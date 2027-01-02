{
const app = document.getElementById('app');
const KEY = 'duel-de-tubes';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const blank = { view: 'home', game: null, setup: null, custom: [], champs: [], draft: { name: '', text: '' }, me: { id: Room.uid(), name: '' }, room: null, tab: 'duel', bt: null, btSet: null, btBest: 0, btRecs: {}, heardIds: [], played: [], pick: '', daily: null, sfx: true, sawBoth: false, vote: null, who: '', shelf: 'tout', last: [], teamOf: {}, side: null };
let S = { ...blank };
if (window.ESSAI) window.ESSAI.S = () => S; // pour les parties simulées (essais/partie.js)
try { S = { ...blank, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
let busy = false, armed = null, note = '';
let titles = false; // liste des titres dépliée dans les réglages
let flow = ''; // couleur de la dernière gagnante, sur laquelle arrive le duel suivant
let listened = false; // le joueur écoute les extraits : la chanson championne démarre alors toute seule
let round = ''; // dernier tour annoncé à l'écran
let live = null, tab = null, myVote = null, dbl = false, due = 0, joinCode = '', closed = '', since = 0, reveal = null; // salon à distance
let invited = false;
const clearVote = () => { myVote = null; dbl = false; };
const clock = () => { due = S.game?.remote && S.game.timer && Engine.next(S.game) ? Date.now() + S.game.timer * 1000 : 0; };
const people = new Map(); // hôte : invités présents
const screens = new Map(); // hôte : télés branchées sur la partie. Elles montrent le jeu, elles ne jouent pas.
let boss = ['', 0]; // télé qui attend : le premier téléphone qui la scanne, et quand
const wide = () => matchMedia('(min-width:900px)').matches;
const isTv = () => S.room?.role === 'guest' && !!S.room.tv;

const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} window.claude?.hot?.snapshot?.(() => S); };
// Partie affichée : celle de l'hôte quand on est invité, sinon la nôtre.
const guest = () => S.view === 'room' && S.room?.role === 'guest';
const G = () => (guest() ? live?.game : S.game);
const hosting = () => S.room?.role === 'host' && !!S.game?.remote;
const song = i => G()?.songs[i];
const ICON = { play: '<svg class="tri" viewBox="0 0 24 24"><path d="M7 4.2c0-1.2 1.3-1.9 2.3-1.3l11.6 7.8c.9.6.9 2 0 2.6L9.3 21.1c-1 .6-2.3-.1-2.3-1.3z"/></svg>', pause: '<svg viewBox="0 0 24 24"><rect x="5" y="3.5" width="5" height="17" rx="1.6"/><rect x="14" y="3.5" width="5" height="17" rx="1.6"/></svg>' };
const face = (b, x) => { const p = Player.state, on = p.key === b.key ? p.status : 'idle'; return { on, html: on === 'loading' ? '' : on === 'playing' ? ICON.pause : ICON.play, label: (on === 'playing' ? 'Mettre en pause ' : on === 'loading' ? 'Chargement de ' : 'Écouter ') + x[0] }; };
// Onde propre à chaque titre. Décorative au départ, elle prend la forme de la vraie musique dès qu'on l'écoute.
const shapes = new Map(), sculpt = (b, x) => { const k = x.join('|'); if (shapes.has(k)) return b.style.setProperty('--w', wave(x, shapes.get(k))); Onde.load('d' + k, Player.src).then(d => { if (!d) return; const l = Onde.shape(d, 24), m = Math.max(...l), z = Math.min(...l); shapes.set(k, l.map(v => (v - z) / (m - z || 1))); if (b.isConnected) b.style.setProperty('--w', wave(x, shapes.get(k))); }); };
const wave = (x, real) => { let h = 7; for (const c of x[0] + x[1]) h = Math.imul(h, 31) + c.codePointAt(0) | 0; const n = 24; return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n * 5 - 2} 32" preserveAspectRatio="none">${Array.from({ length: n }, (_, i) => { h = Math.imul(h ^ h >>> 15, 0x5bd1e995) + i | 0; const v = real ? 4 + 28 * real[i] : 7 + ((h >>> 8) % 100) / 100 * 25 * (.55 + .45 * Math.sin(Math.PI * (i + .5) / n)); return `<rect x="${i * 5}" y="${(16 - v / 2).toFixed(1)}" width="3" height="${v.toFixed(1)}" rx="1.5"/>`; }).join('')}</svg>`).replace(/'/g, '%27')}")`; };
const playBtn = (x, i) => { const f = face({ key: String(i) }, x); return `<button class="play" data-do="play" data-key="${i}" data-on="${f.on}" style='--p:${Player.progress};--w:${wave(x)}' aria-label="${esc(f.label)}"><span class="ic">${f.html}</span><span class="wave"></span></button>`; };
const failText = k => { const p = Player.state; return p.key === String(k) && p.why ? `${esc(p.why)} <a target="_blank" rel="noopener" href="${esc(p.url)}">Spotify</a>` : ''; };
const extra = (x, i) => `<a class="yt" target="_blank" rel="noopener" href="${Player.links(x).youtube}">YouTube</a><p class="fail" role="status" data-fail="${i}">${failText(i)}</p>`;
let drawn = '', turning = 0; // une seule boucle à la fois, et un dessin seulement quand l'onde avance
const turn = () => { cancelAnimationFrame(turning); const b = document.querySelector('.play[data-on=playing]'); if (!b) return; const v = Player.progress.toFixed(3); if (v !== drawn) b.style.setProperty('--p', drawn = v); turning = requestAnimationFrame(turn); };
// Petit bouton d'écoute posé sur une vignette (listes de fin de partie).
const tracks = new Map(), pvKey = x => 'p:' + x[0] + '|' + x[1];
const pvFace = x => { const f = face({ key: pvKey(x) }, x), bad = Player.state.key === pvKey(x) && Player.state.status === 'failed'; return bad ? { on: 'failed', html: '!', label: 'Pas d’extrait pour ' + x[0] } : f; };
const heardCover = x => { tracks.set(pvKey(x), x); const f = pvFace(x); return `<span class="pvw">${Covers.mini(x)}<button class="pv" data-do="hear" data-key="${esc(pvKey(x))}" data-on="${f.on}" aria-label="${esc(f.label)}"><span>${f.html}</span></button></span>`; };
Player.onchange(() => {
  document.querySelectorAll('.pv').forEach(b => { const f = pvFace(tracks.get(b.dataset.key)); b.dataset.on = f.on; b.firstElementChild.innerHTML = f.html; b.setAttribute('aria-label', f.label); });
  document.querySelectorAll('.play').forEach(b => { const x = song(+b.dataset.key); if (!x) return; const f = face({ key: b.dataset.key }, x); b.dataset.on = f.on; b.querySelector('.ic').innerHTML = f.html; b.setAttribute('aria-label', f.label); b.style.setProperty('--p', Player.progress); if (f.on === 'playing') sculpt(b, x); });
  document.querySelectorAll('[data-fail]').forEach(e => { e.innerHTML = failText(e.dataset.fail); }); turn();
});
// La carte choisie à l'accueil devient le ticket de la partie.
const go = view => {
  const card = ['home', 'themes'].includes(S.view) && ['setup', 'btset', 'lobby'].includes(view) && [...document.querySelectorAll('.list[aria-pressed=true]:not([data-code]),.epoch[aria-pressed=true]')].map(e => e.getBoundingClientRect()).find(r => r.bottom > 80 && r.top < innerHeight - 80 && r.right > 60 && r.left < innerWidth - 60);
  if (view === 'home') S.who = ''; if (view === 'themes' && S.view !== 'themes') query = '';
  if (Player.state.key !== null) Player.stop(); if (view !== 'bt') BT.hush(); Fx.hide(); if (view !== S.view) titles = false; S.view = view; armed = null; note = ''; save(); render(); scrollTo(0, 0);
  const t = card && document.querySelector('.ticket'); if (t) { t.getAnimations().forEach(a => a.cancel()); Fx.from(t, card, 480); }
};

// Carte de liste : la couleur d'une de ses pochettes et trois disques qui s'écartent. On évite les pochettes et les couleurs déjà vues à côté.
const looks = new Map(), seen = new Set(); let tail = [];
const look = (id, songs) => {
  if (!looks.has(id)) {
    const pool = songs.slice(0, 24).filter(s => !seen.has(Covers.md5(s))), l = pool.length > 5 ? pool : songs, lead = l.find(s => tail.every(t => Covers.gap(s, t) > 90)) || l[0], three = [lead, ...l.filter(s => s !== lead && Covers.md5(s) !== Covers.md5(lead))].slice(0, 3);
    three.forEach(s => seen.add(Covers.md5(s))); tail = [lead, ...tail].slice(0, 2); looks.set(id, { ground: Covers.ground(lead), fan: [three[1], three[2], three[0]].filter(Boolean) });
  }
  return looks.get(id);
};
const card = (id, songs, name, sub, attrs, on) => { const k = look(id, songs); return `<button class="list theme" style="${k.ground}" ${attrs} aria-pressed="${on}"><span class="fan">${k.fan.map(Covers.lazy).join('')}</span><span class="cap"><b>${esc(name).replace(/\d{4} à \d{4}/, y => `<span class="yrs">${y.replace('à ', 'à\u00a0')}</span>`)}</b><span>${sub}</span></span></button>`; };
const shelf = lists => lists.map(l => card(l.id, l.songs, l.name, `${l.songs.length} titres`, `data-do="choose" data-id="${esc(l.id)}"`, S.pick === l.id)).join('');
const zone = z => shelf(TOPS.filter(t => t.zone === z).reverse().map(t => ({ ...t, name: t.years })));
// Démonstration de l'accueil : des chansons très connues de toutes les décennies, mélangées à chaque visite.
const WALL = [...new Map(Engine.shuffle(THEMES.filter(t => /^(fr|w) /.test(t.k)).flatMap(t => Engine.shuffle(LIBRARY[t.k].slice(0, 20)).slice(0, 6))).filter(Covers.md5).map(s => [Covers.md5(s), s])).values()];
const allLists = () => [...BIG, ...TOPS, ...S.custom];
// Liste choisie : un classement, une liste perso, ou un thème de la bibliothèque (identifiant « t: » puis sa clé).
const listOf = id => { const k = id.startsWith('t:') && id.slice(2); return k ? LIBRARY[k] && { id, name: BR.OF.get(k).full, songs: LIBRARY[k], theme: k } : allLists().find(x => x.id === id); };
const pickAttrs = k => `data-do="choose" data-id="t:${k}"`, pickOn = k => S.pick === 't:' + k;

// Thème touché sur l'accueil : il attend en haut, au-dessus de « Seul » et « Avec des amis », qui lancent alors la partie avec lui.
let picked = '';
const avec = () => (picked ? `<b>${esc(BR.OF.get(picked).full)}</b><span>${LIBRARY[picked].length} chansons. On y joue comment ?</span>` : '');

// Fond du site : un mur de vraies pochettes, celles du thème choisi, qui se fond dans leur couleur. Il reste en place quand la page se redessine.
const mur = document.createElement('div'); mur.id = 'mur'; mur.setAttribute('aria-hidden', 'true'); document.body.prepend(mur);
const fond = view => {
  const fini = view === 'bt' && (guest() ? live?.bt : S.bt)?.phase === 'end' && (guest() ? live.bt : S.bt), play = !fini && ['duel', 'rank', 'bt', 'champ', 'table'].includes(view); mur.hidden = play || view === 'themes'; mur.className = fini ? 'final' : view === 'home' ? '' : 'doux'; if (play || view === 'themes') return;
  const joue = fini ? BT.played(fini) : []; /* à la fin, le mur montre les pochettes de la partie */ const k = fini ? (joue.length > 3 ? 'fin' + fini.uid : '') : view === 'btset' ? S.btSet?.themes?.find(k => LIBRARY[k]) : ['setup', 'lobby'].includes(view) ? S.setup?.theme || S.setup?.name : '', l = k && fini ? joue : k && view === 'btset' ? LIBRARY[k] : k ? S.setup.songs : WALL, key = k || 'accueil'; if (mur.dataset.k === key) return; mur.dataset.k = key;
  const some = [...new Map(l.slice(0, 40).filter(Covers.md5).map(s => [Covers.md5(s), s])).values()], n = Math.min(20, some.length); hex = some.map(s => (Covers.ground(s).match(/#[0-9a-f]{6}/i) || [''])[0]).filter(Boolean), vif = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return Math.max(...c) - Math.min(...c); };
  document.documentElement.style.setProperty('--fond', hex.find(h => vif(h) > 90) || hex[0] || '#ff4a1f'); // une vraie couleur, pas le gris d'une pochette en noir et blanc
  mur.innerHTML = n < 4 ? '' : `<div>${Array.from({ length: 20 }, (_, i) => Covers.mini(some[i % n])).join('')}</div>`;
  if (!Fx.calm()) mur.animate([{ opacity: 0 }, {}], { duration: 700, easing: 'ease-out' });
};

const views = {
  home() {
    const blind = S.tab === 'blind' && !window.claude, g = S.game, d = !blind && g && Engine.next(g);
    const resume = d && !S.room?.open ? `<div class="resume"><div class="pair">${Covers.svg(song(d.pair[0]))}${Covers.svg(song(d.pair[1]))}</div><div><b>${esc(g.name)}</b><br>${Engine.roundName(g, d.r)}, duel ${d.m + 1} sur ${g.wins[d.r].length}</div><div class="btns"><button class="go" data-do="duel">Reprendre</button><button data-do="drop">${armed === 'drop' ? 'Confirmer l’abandon' : 'Abandonner'}</button></div></div>` : '';
    const top = TABS(blind) + HERO(blind, resume + (S.room ? '' : (window.claude ? '' : `<div class="avec" data-avec aria-live="polite">${avec()}</div>` + DOORS) + lucky())), here = !S.room && !window.claude, A = blind ? BT.attrs : pickAttrs, O = blind ? BT.on : pickOn;
    return `<div class="wrap">${top}${S.room || !blind ? '' : BT.daily()}${strip()}
    ${BR.rail('Pour commencer', starters().map(k => (here ? BR.theme(k, k => `data-do="prendre" data-k="${k}"`, k => k === picked) : BR.theme(k, A, O))).join(''), { extra: '<button data-do="themes">Tous les thèmes</button>' })}
    ${!blind && S.champs.length ? `<section><h2>Mes champions</h2><ul class="rail cups">${S.champs.map(c => `<li><span class="cup">${Covers.lazy([c.title, c.artist])}</span><b>${esc(c.title)}</b><span>${esc(c.artist)}</span><span class="mute">${esc(c.list)}, ${esc(c.date)}</span></li>`).join('')}</ul></section>` : ''}
    <p class="mute">${SONGS.length.toLocaleString('fr-FR')} chansons et ${THEMES.filter(t => t.g !== 'y').length} thèmes, sans compter une liste par année.${window.claude ? '' : ' Extraits et pochettes : <a href="https://www.deezer.com" target="_blank" rel="noopener" style="color:inherit">Deezer</a>.'}</p>${foot()}${here ? '' : `<div class="stick pickbar" ${blind ? 'data-pickbar' : 'data-duelbar'}>${blind ? BT.bar() : duelBar()}</div>`}</div>`;
  },
  // Choix du thème : une recherche, des familles, et des vignettes serrées pour tout voir d'un coup d'œil.
  themes() {
    const blind = S.tab === 'blind' && !window.claude, A = blind ? BT.attrs : pickAttrs, O = blind ? BT.on : pickOn, F = families(blind), f = F.some(x => x[0] === S.shelf) ? S.shelf : 'tout';
    const grid = l => `<div class="puces">${l.map(k => tile(k, A, O)).join('')}</div>`, part = (t, l, extra = '') => (l.length ? `<section><div class="headrow"><h2>${t}</h2>${extra}</div>${grid(l)}</section>` : ''), of = g => THEMES.filter(t => t.g === g).map(t => t.k);
    const dec = z => part(z === 'fr' ? 'France, par décennie' : 'Monde, par décennie', of(z), blind ? BT.all(z) : ''), genre = part('Genres', of('st')), mood = part('Ambiances', of('am')), rap = part('Rap', of('rap')), old = part('Joués récemment', (S.last || []).filter(k => LIBRARY[k]).slice(0, 4));
    const mine = `${S.custom.length ? `<section><h2>Mes listes</h2><div class="shelf">${blind ? BT.lists() : shelf(S.custom)}</div></section>` : ''}<section><h2>Créer ma liste</h2><form id="make"><div><label for="lname">Nom</label><input type="text" id="lname" maxlength="60" placeholder="Rap français" value="${esc(S.draft.name)}"></div>
    <div><label for="ltext">Un titre par ligne, puis un tiret et l’artiste</label><textarea id="ltext" placeholder="Bande organisée - 13 Organisé">${esc(S.draft.text)}</textarea><p class="mute" id="count" aria-live="polite"></p></div><button>Enregistrer la liste</button></form></section>`;
    const body = { tout: () => old + genre + mood + rap + dec('fr') + dec('w') + (S.custom.length ? `<section><div class="headrow"><h2>Mes listes</h2></div><div class="shelf">${blind ? BT.lists() : shelf(S.custom)}</div></section>` : ''), st: () => genre, am: () => mood, rap: () => rap, dec: () => dec('fr') + dec('w'), y: () => BR.wheel(A, O), top: () => BR.rail('Grands classements, 64 titres', shelf(BIG)) + BR.rail('Classements France', zone('fr')) + BR.rail('Classements monde', zone('world')), mine: () => mine }[f];
    return `<div class="wrap choix"><div class="top"><button data-do="home">Retour</button><h2>${blind ? 'Choisis tes thèmes' : 'Choisis un thème'}</h2></div>
    <div class="cherche"><label class="sr" for="tq">Chercher un thème</label><input type="search" id="tq" enterkeyhint="search" autocomplete="off" placeholder="Un genre, une année, un artiste" value="${esc(query)}"><div class="onglets" role="group" aria-label="Familles de thèmes">${F.map(([k, t]) => `<button data-do="shelf" data-v="${k}" aria-pressed="${k === f}">${t}</button>`).join('')}</div></div>
    <div data-found ${query ? '' : 'hidden'}>${found()}</div><div data-shelves ${query ? 'hidden' : ''}>${body()}</div><div class="stick pickbar" ${blind ? 'data-pickbar' : 'data-duelbar'}>${blind ? BT.bar() : duelBar()}</div></div>`;
  },
  setup() {
    const s = S.setup, n = s.songs.length, count = size(s), byes = 2 ** Math.ceil(Math.log2(Math.max(2, count))) - count;
    return `<div class="wrap lobby"><div class="top"><button data-do="home">Retour</button><h2>Ton tournoi</h2></div>
    ${ticket(s.songs, s.name, duels(count), '', true)}
    ${sizes(s)}${byes ? `<p class="mute" style="margin:-14px 0 24px">${byes} titre${byes > 1 ? 's passent' : ' passe'} directement au tour suivant.</p>` : ''}
    ${s.id === 'b-mix' ? '' : `<fieldset><legend>Tirage des duels</legend>${seg('random', [[0, s.theme ? 'Par popularité' : s.custom ? 'Dans l’ordre' : 'Par classement'], [1, 'Au hasard']], +s.random)}<p class="mute">${s.random ? 'Tous les duels sont mélangés.' : s.theme ? 'La plus écoutée affronte la moins écoutée : les plus gros tubes se croisent à la fin.' : s.custom ? 'Le premier de ta liste affronte le dernier.' : 'Le premier affronte le dernier : les plus gros tubes se croisent à la fin.'}</p></fieldset>`}
    <fieldset><legend>Qui choisit ?</legend>${seg('votes', [[0, 'Moi seul'], [1, 'Plusieurs, sur ce téléphone']], +s.votes)}</fieldset>
    ${songList(s, count)}
    ${s.custom ? `<p style="margin-bottom:24px"><button data-do="forget">${armed === 'forget' ? 'Confirmer la suppression' : 'Supprimer cette liste'}</button></p>` : ''}
    <div class="stick"><button class="go" data-do="start">Commencer</button></div></div>`;
  },
  // Sur le téléphone : relier une télé, avec ou sans salon déjà ouvert.
  relier: () => `<div class="wrap lobby"><div class="top"><button data-do="retour">Retour</button><h2>Jouer sur la télé</h2></div><p class="lead">La télé montre le jeu et joue la musique. Les téléphones ne servent plus qu’à répondre.</p><ol class="etapes"><li><span>Sur la télé ou un ordinateur, ouvre <b>${esc(site())}</b></span></li><li><span>Touche <b>Jouer sur la télé</b>. Un grand code s’affiche.</span></li><li><span>Scanne-le avec l’appareil photo, ou écris-le ici.</span></li></ol><form id="tvlink"><div><label for="tvcode">Code affiché sur la télé</label><input type="text" class="code" id="tvcode" maxlength="7" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="6 caractères"></div><p class="mute err" id="tverr" role="status"></p><button class="go">Relier la télé</button></form></div>`,
  join: () => `<div class="wrap lobby"><div class="top"><button data-do="home">Accueil</button><h2>${invited ? 'On t’invite à jouer' : 'Rejoindre une partie'}</h2></div>${invited ? '<p class="lead">Écris ton prénom et entre dans la partie. Pas besoin de compte.</p>' : ''}<form id="join"><div ${invited ? 'hidden' : ''}><label for="jcode">Code reçu</label><input type="text" class="code" id="jcode" maxlength="7" autocomplete="off" autocapitalize="characters" placeholder="6 caractères" value="${esc(joinCode)}"></div><div><label for="jname">Ton prénom</label><input type="text" id="jname" maxlength="20" autocomplete="given-name" value="${esc(S.me.name)}"></div><p class="mute err" id="jerr" role="alert">${esc(closed)}</p><button class="go">Entrer dans la partie</button></form></div>`,
  lobby() {
    const s = S.setup, count = size(s);
    return salon({ songs: s.songs, name: s.name, sub: duels(count), body: `${sizes(s)}
    <fieldset><legend>Temps pour voter</legend>${seg('timer', [[0, 'Libre'], [40, '40 s'], [20, '20 s']], s.timer || 0)}</fieldset>
    ${songList(s, count)}<p class="rule"><span class="x2">×2</span>${rule(count)}</p>` });
  },
  room: () => isTv() && !live ? `<div class="salle libre"><div><p class="marque">Duel de tubes</p><h1>Scanne pour jouer</h1><p class="lead">Le premier téléphone choisit la musique et mène la partie. Les autres scannent ensuite.</p><form id="join"><label for="jcode">Une partie est déjà ouverte&nbsp;? Entre son code</label><div class="inline"><input type="text" class="code" id="jcode" maxlength="7" autocomplete="off" autocapitalize="characters" placeholder="6 caractères"><button>Afficher</button></div><p class="mute err" id="jerr" data-state role="status">${esc(stateText())}</p></form></div><div class="invite"><div class="qr" role="img" aria-label="QR code pour commencer une partie">${qr(inviteUrl())}</div><p>Ou écris ce code sur ton téléphone, dans « Jouer sur la télé »</p><div class="bigcode">${esc(S.room.code)}</div></div><button class="coin" data-do="quit">Quitter</button></div>` : isTv() ? `<div class="salle"><div><p class="marque">${live?.kind === 'blind' ? 'Blind test' : 'Duel de tubes'}</p><h1>${live ? esc(live.list || 'À vous de jouer') : 'Un instant'}</h1><p class="lead" data-state role="status">${esc(stateText())}</p><ul class="people${live?.teams ? ' squads' : ''}" data-people>${live ? peopleList() : ''}</ul></div><div class="invite"><div class="qr" role="img" aria-label="QR code pour rejoindre la partie">${qr(inviteUrl())}</div><p>Scanne pour jouer, ou entre ce code sur ${esc(site())}</p><div class="bigcode">${esc(S.room.code)}</div></div><button class="coin" data-do="quit">Quitter</button></div>` : `<div class="wrap lobby"><div class="top"><button data-do="quit">Quitter</button><h2>${live ? 'Tu es dans la partie' : 'Un instant'}</h2></div>${live ? `<div class="ticket" style="${Covers.ground([live.list, ''])}"><div class="tt big"><p>${esc((live.people[0]?.name || 'Hôte').replace(/^Hôte$/, 'L’hôte'))} a choisi</p><h3>${esc(live.list)}</h3></div></div>` : ''}<p class="lead" data-state role="status">${esc(stateText())}</p>${live ? `<section><h2>Joueurs</h2><ul class="people${live.teams ? ' squads' : ''}" data-people>${peopleList()}</ul>${Fx.dock()}</section>${live.kind === 'blind' ? BT.waiting(live) : `<p class="rule"><span class="x2">×2</span>${rule(live.count)}</p>`}` : ''}</div>`,
  btset: () => BT.setup(), bt: () => BT.view(),
  duel() {
    const g = G(), far = guest() || hosting(), gr = Covers.grounds(...Engine.next(g).pair.map(song)), d = Engine.next(g), done = g.log.length;
    const last = d.r === g.wins.length - 1, side = k => { const x = song(d.pair[k]), y = yearOf(x); return `<div class="side" data-side="${k}" style="${gr[k]}"><button class="pick" data-do="pick" data-k="${k}" aria-label="${g.votes || far ? 'Voter pour' : 'Choisir'} ${esc(x[0])}, ${esc(x[1])}"></button><div class="art">${Covers.svg(x)}</div><div class="info"><h3${x[0].length > 28 || /\S{12,}/.test(x[0]) ? ' class="long"' : ''}>${esc(x[0])}</h3><p>${esc(x[1])}${y ? ` <span class="yr">${y}</span>` : ''}${g.votes && !far ? ` <b>· ${g.tally[k]} vote${g.tally[k] > 1 ? 's' : ''}</b>` : ''}</p>${beat(g, d.pair[k])}<p class="vote" data-vote="${k}"></p>${playBtn(x, d.pair[k])}${extra(x, d.pair[k])}</div></div>`; };
    const tie = g.tally[0] === g.tally[1];
    return `<div id="duel"${last ? ' class="final"' : ''}><div class="bar"><button data-do="${guest() ? 'quit' : 'home'}">${guest() ? 'Quitter' : 'Accueil'}</button><div><b>${Engine.roundName(g, d.r)}</b><span class="mute">${g.wins[d.r].length > 1 ? `Duel ${d.m + 1} sur ${g.wins[d.r].length}` : 'Dernier duel'}<span data-clock></span></span></div><button data-do="table">Tableau</button></div>
    ${steps(g, d.r)}
    <div class="arena" style="${flow}">${side(0)}${window.claude ? '<span class="vs" aria-hidden="true">VS</span>' : `<button class="vs" data-do="both" aria-label="Écouter les deux extraits à la suite"><svg viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="26"/><circle cx="29" cy="29" r="26" data-leg/></svg><b>VS</b><i>${ICON.pause}</i></button>${S.sawBoth || done ? '' : '<span class="tip" aria-hidden="true">Écouter les deux</span>'}`}${side(1)}</div>
    ${far || done || g.tally[0] + g.tally[1] ? '' : `<p class="how">${g.votes ? 'Chacun touche sa préférée, puis Valider' : 'Touche la chanson que tu gardes'}</p>`}
    <div class="tools${far ? ' far' : ''}">${far ? `<div class="state"><div class="faces" data-ballots>${ballots()}</div><p data-state role="status">${esc(stateText())}</p></div><div data-act>${action()}</div></div>${Fx.dock()}</div>` : `<button data-do="undo" ${done || g.tally[0] + g.tally[1] ? '' : 'disabled'}>Annuler</button><button data-do="luck" ${g.votes && !tie ? 'disabled' : ''}>${g.votes && tie && g.tally[0] ? 'Départager au sort' : 'Au hasard'}</button>${g.votes ? `<button class="go" data-do="close" ${tie ? 'disabled' : ''}>Valider</button>` : ''}</div></div>`}`;
  },
  // Départager les chansons qui ne se sont jamais croisées, pour un top 10 exact.
  rank() {
    const g = S.game, { ask, left } = Engine.top(g, 10, g.extra), gr = Covers.grounds(...ask.map(song));
    const side = k => { const x = song(ask[k]), y = yearOf(x); return `<div class="side" data-side="${k}" style="${gr[k]}"><button class="pick" data-do="better" data-k="${k}" aria-label="Préférer ${esc(x[0])}, ${esc(x[1])}"></button><div class="art">${Covers.svg(x)}</div><div class="info"><h3${x[0].length > 28 || /\S{12,}/.test(x[0]) ? ' class="long"' : ''}>${esc(x[0])}</h3><p>${esc(x[1])}${y ? ` <span class="yr">${y}</span>` : ''}</p>${playBtn(x, ask[k])}</div></div>`; };
    return `<div id="duel"><div class="bar"><button data-do="champ">Arrêter</button><div><b>Ton top 10</b><span class="mute">Encore ${left > 1 ? `environ ${left} duels` : 'un duel'}</span></div><button data-do="unrank" ${g.extra?.length ? '' : 'disabled'}>Annuler</button></div><div class="arena">${side(0)}<span class="vs" aria-hidden="true">VS</span>${side(1)}</div></div>`;
  },
  table() {
    const g = G(), now = Engine.next(g), king = now ? null : Engine.champion(g);
    return `<div class="wrap"><div class="top"><button data-do="${guest() ? 'untable' : Engine.next(g) ? 'duel' : 'champ'}">Retour</button><h2>Tableau</h2></div>${hosting() && g.log.length && Engine.next(g) ? '<p style="margin-bottom:20px"><button data-do="undo">Annuler le dernier duel</button></p>' : ''}<div class="rounds">${g.wins.map((ms, r) => `<button data-do="round" data-r="${r}">${ms.length === 1 ? 'Finale' : ms.length === 2 ? 'Demies' : ms.length === 4 ? 'Quarts' : ms.length + 'es'}</button>`).join('')}</div><div class="cols" tabindex="0" aria-label="Tableau du tournoi, défile sur le côté">${g.wins.map((ms, r) => `<div class="col${r ? ' in' : ''}${r < g.wins.length - 1 ? ' out' : ''}"><h3>${Engine.roundName(g, r)}</h3><ol>${ms.map((w, m) => {
      const p = Engine.pair(g, r, m), sc = g.scores[r + '-' + m];
      return `<li class="${king !== null && w === king ? 'king1' : ''}${now && now.r === r && now.m === m ? ' now' : ''}"><div class="m">${p.map((x, k) => x === null ? `<div class="l n">${r ? 'À venir' : 'Passe directement'}</div>` : `<div class="${w === null ? '' : w === x ? 'w' : 'l'}">${Covers.mini(song(x))}<span>${esc(song(x)[0])}</span>${sc ? `<span>${sc[k]}</span>` : ''}</div>`).join('')}</div></li>`;
    }).join('')}</ol></div>`).join('')}</div></div>`;
  },
  champ() {
    const g = G(), w = Engine.champion(g), x = song(w);
    const path = g.wins.map((ms, r) => { const m = ms.indexOf(w), p = Engine.pair(g, r, m), o = p.find(v => v !== w), sc = g.scores[r + '-' + m]; return [Engine.roundName(g, r), o === null ? null : song(o), sc && p[0] !== w ? [sc[1], sc[0]] : sc]; });
    return `<header class="champ king" style="${crowned === g.uid ? flow : Covers.ground(x)}">${Fx.confetti()}<div class="art">${Fx.disc()}${Covers.svg(x)}</div><p><b>Champion, ${esc(g.name)}</b></p><h1>${esc(x[0])}</h1><p style="font-size:19px">${esc(x[1])}${yearOf(x) ? ` <span class="yr">${yearOf(x)}</span>` : ''}</p>${playBtn(x, w)}${extra(x, w)}<div class="btns">${guest() ? '' : '<button class="go" data-do="again">Rejouer</button><button data-do="other">Autre thème</button>'}${window.claude ? `<button data-do="copy">${note || 'Copier le résultat'}</button>` : `<button data-do="image">${note || 'Partager en image'}</button>`}</div>${g.remote ? Fx.dock() : ''}</header>
    <div class="wrap">${g.remote ? compat(guest() ? g.stats : Engine.stats(g)) : ''}${topTen(g)}${story(g)}<section><h2>Son parcours</h2><ul class="rows">${[...path].reverse().map(([r, o, sc]) => `<li>${o ? Covers.mini(o) : ''}<div><span class="mute">${r}</span><br>${o ? `bat <b>${esc(o[0])}</b>${o[1] ? ', ' + esc(o[1]) : ''}${sc ? ` (${sc[0]} à ${sc[1]})` : ''}` : 'Passe directement'}</div></li>`).join('')}</ul></section>${ages(g)}<div class="btns"><button data-do="table">Voir le tableau</button>${guest() ? '<button data-do="quit">Quitter la partie</button>' : `<button data-do="undo">Annuler le dernier choix</button>${S.room ? '<button data-do="change">Changer de jeu</button><button data-do="closeRoom">Fermer le salon</button>' : '<button data-do="home">Accueil</button>'}`}</div></div>`;
  }
};

// Les chansons que celle-ci a déjà éliminées.
const beat = (g, i) => { const l = Engine.beaten(g, i).map(song); return l.length ? `<p class="beat"><span class="sr">A éliminé ${l.map(x => esc(x[0])).join(', ')}</span><span aria-hidden="true">A éliminé</span><span class="past" aria-hidden="true">${l.map(Covers.mini).join('')}</span></p>` : ''; };
// Les trois chansons qui ont fini juste derrière.
const chasers = g => {
  const last = g.wins.length - 1, w = Engine.champion(g), lose = (r, m) => { const p = Engine.pair(g, r, m), x = p.find(v => v !== g.wins[r][m]); return p.includes(null) || x === undefined ? null : x; };
  const l = [[lose(last, 0), 'Finaliste'], ...(last ? [[lose(last - 1, 0), 'Demi-finaliste'], [lose(last - 1, 1), 'Demi-finaliste']] : [])].filter(x => x[0] !== null && x[0] !== w);
  return l.length < 3 ? [] : l;
};
// Le classement des dix premières, déduit des duels joués.
const topTen = g => {
  const { top, ask, left } = Engine.top(g, 10, g.extra || []); if (top.length < 4) return ''; const mine = !g.remote && !guest();
  return `<section><h2>${g.remote ? 'Votre' : 'Ton'} top ${top.length}</h2><ol class="ten">${top.map((i, k) => `<li><i>${k + 1}</i>${window.claude ? Covers.mini(song(i)) : heardCover(song(i))}<div><b>${esc(song(i)[0])}</b><span class="mute">${esc(song(i)[1])}</span></div></li>`).join('')}</ol>${ask && mine ? `<div class="fin"><p class="mute">Certaines de ces chansons ne se sont jamais croisées\u00a0: leur ordre est une estimation. ${left > 1 ? `Encore ${left} duels environ` : 'Encore un duel'} pour un classement exact.</p><button data-do="rank">${g.extra?.length ? 'Continuer à départager' : 'Départager les ex æquo'}</button></div>` : ''}</section>`;
};
const span = ms => { const s = Math.round(ms / 1000); return s < 60 ? `${s} s` : `${Math.floor(s / 60)} min${s % 60 ? ' ' + s % 60 + ' s' : ''}`; };
// Seul : ce que la partie a eu de remarquable.
const story = g => {
  if (g.remote || g.votes) return ''; const f = Engine.facts(g), name = i => `<b>${esc(song(i)[0])}</b>`, l = [];
  if (f.upset) l.push([[f.upset[0], f.upset[1]], 'Ta plus grosse surprise', `${name(f.upset[0])}, ${f.upset[0] + 1}e au départ, élimine ${name(f.upset[1])}, ${f.upset[1] + 1 === 1 ? '1re' : f.upset[1] + 1 + 'e'}`]);
  if (f.hard) l.push([[f.hard[0], f.hard[1]], 'Ton choix le plus difficile', `${span(f.hard[2])} entre ${name(f.hard[0])} et ${name(f.hard[1])}`]);
  return l.length ? `<section><h2>Ta partie</h2>${f.time > 20000 ? `<p class="mute" style="margin:-8px 0 8px">${f.duels} duels en ${span(f.time)}.</p>` : ''}<ul class="rows facts">${l.map(([p, t, x]) => `<li><span class="two">${p.map(i => Covers.mini(song(i))).join('')}</span><div><span class="mute">${t}</span><br>${x}</div></li>`).join('')}</ul></section>` : '';
};

// Progression : un segment par tour, aussi long que son nombre de duels.
const steps = (g, now) => `<div class="prog steps">${g.wins.map((ms, r) => { const byes = r ? 0 : ms.filter((_, m) => Engine.pair(g, 0, m).includes(null)).length, all = ms.length - byes, ok = r > now ? 0 : ms.filter(w => w !== null).length - byes; return `<span style="flex-grow:${Math.max(all, 1.6)}"><i style="--v:${ok / all};--was:${ok && (r === now || r === now - 1 && !g.wins[now].some(w => w !== null)) ? (ok - 1) / all : ok / all}"></i></span>`; }).join('')}</div>`;
const seg = (name, opts, val) => `<div class="seg barre" style="--n:${opts.length}">${opts.map(([v, t]) => `<label><input type="radio" name="${name}" value="${v}" ${String(v) === String(val) ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>`;
const size = s => (s.size && s.size < s.songs.length ? s.size : s.songs.length);
const duels = n => `${n} chansons, ${n - 1} duel${n > 2 ? 's' : ''}`;
const sizes = s => { const n = s.songs.length; return `<fieldset><legend>Nombre de chansons</legend>${seg('size', [...[8, 16, 32, 64].filter(x => x < n).map(x => [x, x]), [0, n]], size(s) === n ? 0 : s.size)}</fieldset>`; };
const songList = (s, count) => `<section><button data-do="titles" aria-expanded="${titles}">${titles ? 'Masquer les chansons' : 'Voir les chansons'}</button>${s.theme && LIBRARY[s.theme]?.length > 16 ? ' <button data-do="redraw">Nouveau tirage</button>' : ''}${titles ? `<ul class="rows" style="margin-top:12px">${s.songs.map(([t, a], i) => `<li ${i >= count ? 'style="opacity:.4"' : ''}><i>${i + 1}</i>${Covers.mini([t, a])}<div><b>${esc(t)}</b><br><span class="mute">${esc(a)}</span></div><button data-do="cut" data-i="${i}" aria-label="Retirer ${esc(t)}" ${s.songs.length <= 2 ? 'disabled' : ''}>×</button></li>`).join('')}</ul>` : ''}</section>`;
const tvText = () => (screens.size ? 'Télé reliée. Les téléphones servent à répondre.' : 'Elle montre le jeu, les téléphones servent à répondre.');
const ticket = (songs, name, sub, code, swap) => `<div class="ticket" style="${Covers.ground(songs[0])}"><div class="strip">${songs.slice(0, 5).map(Covers.mini).join('')}</div><div class="tt"><div><h3>${esc(name)}</h3><p>${sub}</p></div>${code || swap ? '<button data-do="themes">Changer</button>' : ''}</div>${code ? `<div class="stub"><div class="qr" role="img" aria-label="QR code pour rejoindre la partie">${qr(inviteUrl())}</div><div><p>Scanne pour jouer, ou entre le code</p><div class="bigcode">${esc(S.room.code)}</div></div></div>` : ''}</div>`;
// Salon d'invitation, le même pour les deux modes. extra : dans la section Joueurs, before puis body : réglages en dessous.
const salon = ({ songs, name, sub, before = '', extra = '', body = '' }) => `<div class="wrap lobby"><div class="top"><button data-do="closeRoom">${armed === 'closeRoom' ? 'Fermer le salon ?' : 'Annuler'}</button><h2>Invite tes amis</h2></div>
    ${ticket(songs, name, sub, true)}${window.claude ? '' : `<div class="relier"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="12.5" rx="2"/><path d="M8 20.5h8"/></svg><p><b>Jouer sur la télé</b><span data-tv>${tvText()}</span></p><button data-do="relier">${screens.size ? 'En ajouter une' : 'Relier'}</button></div>`}
    <form class="namer"><div><label for="hname">Ton prénom</label><input type="text" id="hname" maxlength="20" autocomplete="given-name" enterkeyhint="done" placeholder="Pour que tes amis te reconnaissent" value="${esc(S.me.name)}"></div></form>
    <section><h2>Joueurs</h2><ul class="people${sided() ? ' squads' : ''}" data-people>${peopleList()}</ul><p class="mute" data-state role="status">${esc(stateText())}</p>${extra}<div data-dock>${people.size ? Fx.dock() : ''}</div></section>
    ${before}
    ${body}<p class="mute">Garde cette page ouverte : ton téléphone mène la partie.</p>
    <div class="stick two" data-foot>${salonFoot()}</div></div>`;
const salonFoot = () => { const blind = S.view === 'btset', ok = people.size || (blind && BT.ready()); return `<button class="${ok ? '' : 'go'}" data-do="share">${note || 'Envoyer le lien'}</button>${ok ? `<button class="go" data-do="${blind ? 'btbegin' : 'begin'}">Commencer</button>` : ''}`; };
// Accueil : barre du bas et bandeau du salon, communs aux deux modes.
const pickBar = (what, solo, room) => {
  const blind = solo === 'btsolo', two = S.room ? (people.size ? `<button data-do="${room}">${armed === 'invite' ? 'Sûr ?' : 'Réglages'}</button><button class="go" data-do="fast">${armed === 'fast' ? 'Remplacer la partie ?' : 'Lancer la partie'}</button>` : `<button class="go" data-do="${room}">${armed === 'invite' ? 'Arrêter le tournoi en cours ?' : 'Continuer avec mes amis'}</button>`)
    : S.who === 'solo' ? `<button data-do="${solo}">Réglages</button><button class="go" data-do="fast">${armed === 'fast' ? 'Remplacer la partie ?' : 'Jouer'}</button>` : S.who === 'room' ? `<button class="go" data-do="${room}">Inviter mes amis</button>` : `<button data-do="${solo}">Jouer seul</button>${window.claude ? '' : `<button class="go" data-do="${room}">Inviter mes amis</button>`}`;
  return `<p>${what}</p><div class="two">${two}</div>`;
};
// Thèmes proposés d'entrée : les derniers joués, puis des valeurs sûres. Noël seulement en fin d'année.
const starters = () => { const m = new Date().getMonth(); return [...new Set([...(S.last || []).slice(0, 3), ...(m === 11 ? ['noel'] : []), 'fete', 'fr 1980', 'rap', 'w 2000', 'rock', 'house', 'boys', 'dessin', 'popfr', 'reggae'])].filter(k => LIBRARY[k]).slice(0, 9); };
const families = blind => [['tout', 'Tout'], ['st', 'Genres'], ['am', 'Ambiances'], ['rap', 'Rap'], ['dec', 'Décennies'], ['y', 'Années'], ...(blind ? [] : [['top', 'Classements']]), ['mine', 'Mes listes']];
const tile = (k, A, O, sub) => { const t = BR.OF.get(k), g = t.g === 'fr' || t.g === 'w' || t.g === 'rap' ? t.name : t.g === 'y' ? t.full : t.name, s = front(k); return `<button class="theme puce" style="${Covers.ground(s)}" ${A(k)} aria-pressed="${O(k)}">${Covers.lazy(s)}<span><b>${esc(sub ? t.full : g)}</b><span>${sub || LIBRARY[k].length + ' chansons'}</span></span></button>`; };
// Pochette de chaque vignette : une chanson connue du thème, jamais deux fois la même image à l'écran.
const fronts = new Map(), taken = new Set(), front = k => { if (!fronts.has(k)) { const l = Engine.shuffle(LIBRARY[k].slice(0, 20)), s = l.find(x => !taken.has(Covers.md5(x))) || l[0]; taken.add(Covers.md5(s)); fronts.set(k, s); } return fronts.get(k); };
let query = '';
const flat = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const ALSO = { rap: 'hip hop rappeurs', rapus: 'hip hop us americain', house: 'eurodance club dj techno annees 90', electro: 'techno dj club edm', metal: 'hard rock heavy', soul: 'rnb r n b rhythm and blues', disco: 'funk', reggae: 'ska dancehall jamaique', zouk: 'antilles kompa tropical', rai: 'maghreb arabe algerie', afro: 'afrobeats afrique coupe decale', kpop: 'coree k pop', jazz: 'swing crooner', country: 'folk', cinema: 'film bande originale', serie: 'television generique', dessin: 'disney enfants', fete: 'danse fete mariage', slow: 'amour', musical: 'spectacle', chanson: 'brel brassens aznavour texte', variete: 'chanson francaise', ete: 'vacances soleil', noel: 'christmas', boys: 'boysband' };
// La recherche regarde le nom des thèmes, les années, puis les artistes : un artiste donne les thèmes où il revient le plus.
const found = () => {
  const q = flat(query); if (!q) return ''; const blind = S.tab === 'blind' && !window.claude, A = blind ? BT.attrs : pickAttrs, O = blind ? BT.on : pickOn, words = q.split(' ');
  const named = THEMES.filter(t => { const h = flat(t.full + ' ' + t.name + ' ' + (ALSO[t.k] || '')); return words.every(w => h.split(' ').some(x => x.startsWith(w))); }).sort((a, b) => (a.g === 'y') - (b.g === 'y')).slice(0, 12).map(t => tile(t.k, A, O));
  const count = new Map(), who = q.length > 1 && SONGS.find(s => s[1].split(/, | et | & /).some(n => flat(n) === q)) || !named.length && q.length > 2 && SONGS.find(s => (' ' + flat(s[1])).includes(' ' + q)); if (who) for (const t of THEMES) if (t.g !== 'y') { const n = LIBRARY[t.k].filter(s => flat(s[1]).includes(q)).length; if (n) count.set(t.k, n); }
  const by = [...count].sort((a, b) => b[1] / LIBRARY[b[0]].length - a[1] / LIBRARY[a[0]].length).slice(0, 6).map(([k, n]) => tile(k, A, O, `${n} chanson${n > 1 ? 's' : ''} de ${esc(who[1].split(/, | et /).find(x => flat(x).includes(q)) || who[1])}`));
  return (named.length ? `<section><h2>Thèmes</h2><div class="puces">${named.join('')}</div></section>` : '') + (by.length ? `<section><h2>Avec cet artiste</h2><div class="puces">${by.join('')}</div></section>` : '') || '<p class="lead">Rien à ce nom. Essaie un genre, une décennie ou un artiste connu.</p>';
};
const sided = () => (guest() ? (live?.kind === 'blind' ? live.teams : 0) : S.view === 'btset' ? BT.teams() : 0);
const crowd = () => [...voters(), ...(S.btSet?.mode !== 'write' ? (S.btSet?.locals || []).map((n, i) => ({ id: 'l' + i, name: n })) : [])];
const duelBar = () => { const l = listOf(S.pick); return l ? pickBar(`<b>${esc(l.name)}</b>, ${l.songs.length} chansons`, 'solo', 'invite') : ''; };
const lucky = () => (armed === 'surprise' ? LUCKY.replace('Partie surprise', 'Remplacer ta partie ?').replace('Un thème au hasard, et c’est parti', 'Tu as un tournoi en cours. Touche encore pour l’effacer') : LUCKY);
const strip = () => (window.claude ? '' : S.room?.open ? `<div class="friends slim"><p><b>Ton salon est ouvert</b><br><span data-crew>${crew()}</span></p><button data-do="closeRoom">${armed === 'closeRoom' ? 'Sûr ?' : 'Fermer'}</button></div>` : '<div class="friends slim quiet"><p>Un ami a déjà créé une partie&nbsp;?</p><button data-do="tele">Jouer sur la télé</button><button data-do="code">J’ai un code</button></div>');
const crew = () => (people.size ? `${[...people.values()].map(p => esc(p.name)).slice(0, 4).join(', ')}${people.size > 4 ? '…' : ''} attend${people.size > 1 ? 'ent' : ''} ton choix.` : `Code ${esc(S.room.code)}`);
const foot = () => `<p class="feet"><button data-do="sfx" aria-pressed="${S.sfx}">Bruitages : ${S.sfx ? 'oui' : 'non'}</button></p>`;
const rule = n => { const j = Engine.jokers(n); return `<span>Chacun a <b>${j} vote${j > 1 ? 's' : ''} double${j > 1 ? 's' : ''}</b> à garder pour sauver sa chanson. Personne ne le voit avant le résultat.</span>`; };
// Seul : la décennie qui a gagné la plus grande part de ses duels.
const ages = g => {
  if (g.remote) return ''; const by = {};
  g.wins.forEach((ms, r) => ms.forEach((w, m) => { const p = Engine.pair(g, r, m); if (!p.includes(null)) p.forEach(i => { const y = yearOf(song(i)), d = Math.floor(y / 10) * 10; if (y) { const e = by[d] ||= [0, 0]; e[0] += +(i === w); e[1]++; } }); }));
  const l = Object.entries(by).filter(e => e[1][1] > 3).map(([d, [a, b]]) => [d, Math.round(a / b * 100)]).sort((a, b) => b[1] - a[1]); if (l.length < 2) return '';
  return `<section><h2>Tes époques</h2><ul class="match era">${l.map(([d, v]) => `<li><div><b>Années ${d < 2000 ? d % 100 : d}</b><i style="--v:${v}%"></i></div><strong>${v} %</strong></li>`).join('')}</ul><p class="mute" style="margin-top:14px">Part des duels gagnés par les chansons de chaque décennie.</p></section>`;
};
const pct = p => Math.round(p[2] / p[3] * 100);
const taste = v => (v >= 80 ? 'Presque la même oreille' : v >= 60 ? 'Des goûts très proches' : v >= 40 ? 'Une chanson sur deux' : 'Des goûts opposés');
// Fin de partie entre amis : qui a voté comme qui.
const compat = st => {
  if (!st?.pairs.length) return '';
  const { players, pairs, follow, split } = st, me = players.findIndex(p => p[0] === S.me.id), name = i => (i === me ? 'Toi' : esc(players[i][1])), av = i => face1(players[i][1], i), faces = l => `<span class="faces">${l.map(av).join('')}</span>`;
  const top = pairs[0], low = pairs[pairs.length - 1], mine = pairs.filter(p => p[0] === me || p[1] === me), many = players.length > 2;
  const names = p => (p[1] === me ? `${name(p[1])} et ${name(p[0])}` : `${name(p[0])} et ${name(p[1])}`), rate = i => follow[i][0] / follow[i][1];
  const rank = players.map((_, i) => i).filter(i => follow[i][1] >= 3).sort((a, b) => rate(b) - rate(a)), lead = rank[0], reb = rank[rank.length - 1];
  const award = (t, i, d) => `<li>${av(i)}<div><b>${t} : ${name(i)}</b><br><span class="mute">${d}</span></div></li>`;
  const awards = many && rank.length > 2 && rate(lead) > rate(reb) ? award('Le plus suivi', lead, `Sa chanson a gagné ${follow[lead][0]} fois sur ${follow[lead][1]}`) + award('Le rebelle', reb, `Contre le résultat ${follow[reb][1] - follow[reb][0]} fois sur ${follow[reb][1]}`) : '';
  return `<section><h2>${many ? 'Le duo le plus compatible' : 'Votre compatibilité'}</h2><div class="duo"><div class="faces">${av(top[0])}${av(top[1])}</div><div class="pct"><span data-up="${pct(top)}">${pct(top)}</span> %</div><p><b>${names(top)}</b></p><p>${taste(pct(top))} : ${top[2]} vote${top[2] > 1 ? 's' : ''} en commun sur ${top[3]}</p></div></section>
  ${many && mine.length ? `<section><h2>Avec toi</h2><ul class="match">${mine.map(p => { const o = p[0] === me ? p[1] : p[0]; return `<li>${av(o)}<div><b>${name(o)}</b><i style="--v:${pct(p)}%"></i></div><strong>${pct(p)} %</strong></li>`; }).join('')}</ul></section>` : ''}
  ${awards || (many && low !== top) ? `<section><h2>Le palmarès</h2><ul class="rows">${awards}${many && pct(low) < pct(top) ? `<li>${faces([low[0], low[1]])}<div><b>Le duo le plus opposé : ${names(low)}</b><br><span class="mute">${low[2]} vote${low[2] > 1 ? 's' : ''} en commun sur ${low[3]}</span></div></li>` : ''}</ul></section>` : ''}
  ${split.length ? `<section><h2>Les duels qui vous ont divisés</h2><ul class="split">${split.map(([a, b, x, y]) => `<li>${[[a, x], [b, y]].map(([s, w]) => `<div>${Covers.mini(song(s))}<span>${esc(song(s)[0])}</span>${faces(w.slice(0, 5))}</div>`).join('')}</li>`).join('')}</ul></section>` : ''}`;
};
const render = () => {
  if (['duel', 'table', 'champ'].includes(S.view) && !S.game) S.view = 'home';
  if (S.view === 'setup' && !S.setup) S.view = 'home';
  if (S.view === 'duel' && !Engine.next(S.game)) S.view = 'champ';
  if (S.view === 'champ' && Engine.next(S.game)) S.view = 'duel';
  if (S.view === 'lobby' && (!S.setup || S.room?.role !== 'host')) S.view = 'home';
  if (S.view === 'room' && !S.room) S.view = 'home';
  if (S.view === 'bt' && !S.bt) S.view = 'home';
  if (S.view === 'btset' && !S.btSet?.themes?.length) S.view = 'themes';
  if (S.view === 'rank' && (!S.game || Engine.next(S.game) || !Engine.top(S.game, 10, S.game.extra).ask)) S.view = S.game ? 'champ' : 'home';
  let view = S.view;
  if (guest() && live?.bt) view = 'bt';
  const wasView = app.dataset.view, was = document.activeElement?.id;
  if (guest() && live?.game) view = tab || (Engine.next(live.game) ? 'duel' : 'champ');
  const won = document.querySelector('.side.won .art')?.getBoundingClientRect(); // avant de toucher à la mise en page, sinon la mesure est fausse
  app.style.cssText = ['duel', 'rank'].includes(view) || (view === 'bt' && (guest() ? live.bt : S.bt).phase !== 'end') ? 'min-height:100%;display:grid' : '';
  const rails = wasView === view ? [...document.querySelectorAll('.rail')].map(e => e.scrollLeft) : [];
  const tabs = document.querySelector('.pill')?.className, g = G(), key = view + (view === 'duel' ? g.log.length : view === 'home' ? S.tab : view === 'rank' ? (g.extra || []).length : view === 'bt' ? (guest() ? live.bt : S.bt).phase === 'end' : '');
  app.classList.toggle('enter', app.dataset.key !== key); app.dataset.key = key;
  app.classList.toggle('tabbed', view === 'home' && wasView === 'home' && app.classList.contains('enter')); // simple changement d'onglet
  app.classList.toggle('tele', isTv());
  app.innerHTML = views[view]();
  if (!app.classList.contains('enter')) document.querySelectorAll('.rail').forEach((e, i) => { if (rails[i]) e.scrollLeft = rails[i]; });
  if (app.classList.contains('enter')) Fx.rise(app);
  if (view === 'champ') Fx.from(document.querySelector('.king .art'), won);
  if (view === 'home') { const p = document.querySelector('.pill'); if (p && tabs && p.className !== tabs && !Fx.calm()) p.animate([{ transform: `translateX(${S.tab === 'blind' ? 0 : 100}%)` }, { transform: `translateX(${S.tab === 'blind' ? 100 : 0}%)` }], { duration: 280, easing: 'cubic-bezier(.32,.72,0,1)' }); Fx.demo(document.querySelector('.demo'), WALL); Covers.watch(); }
  if (view === 'themes') { const b = S.tab === 'blind' && !window.claude; BR.mount(b ? BT.attrs : pickAttrs, b ? BT.on : pickOn); Covers.watch(); }
  fond(view);
  app.dataset.view = view; if (was && was !== 'btq' && wasView === view) document.getElementById(was)?.focus({ preventScroll: true });
  Fx.sound = S.sfx; Fx.awake(!!S.room || view === 'bt' || view === 'duel');
  tone(view === 'champ' ? (document.querySelector('.king').getAttribute('style').match(/#\w+/) || [''])[0] : '');
  if (view === 'duel') { marks(); announce(); ahead(); onDuel(); } else if (view !== 'table') { opened = ['', 0]; both = false; }
  if (view === 'table') document.querySelector('.now')?.scrollIntoView({ block: 'center', inline: 'center' });
  if (view === 'champ') { round = ''; if (!window.claude) Fx.prepare('champ' + JSON.stringify(G().wins), champStory); if (wasView === 'duel') { Fx.sfx('win'); if (listened) { const w = Engine.champion(G()); setTimeout(() => { if (app.dataset.view === 'champ' && Player.state.key === null) Player.toggle(String(w), song(w)); }, 900); } } }
  if (view === 'bt') BT.patch();
  if (document.getElementById('ltext')) count();
};
// Prépare les extraits de ce duel et les pochettes des deux suivants : tout part à l'instant où on appuie.
const ahead = () => {
  const g = G(), d = Engine.next(g), soon = []; for (let m = d.m; m < g.wins[d.r].length && m < d.m + 3; m++) soon.push(...Engine.pair(g, d.r, m)); if (g.wins[d.r + 1]) for (let m = 0; m < 2; m++) soon.push(...(Engine.pair(g, d.r + 1, m) || []));
  Covers.warm(soon.filter(i => i !== null && i !== undefined).map(song)); d.pair.forEach(i => Player.warm(song(i)));
};
// Barre du navigateur : elle prend la couleur de la page du champion.
const BARS = [...document.querySelectorAll('meta[name=theme-color]')].map(e => [e, e.content]), tone = c => BARS.forEach(([e, d]) => { if (e.content !== (c || d)) e.content = c || d; });

// ---- Écoute à la suite : 12 secondes de la première, 12 de la seconde, puis pareil aux duels suivants jusqu'à ce qu'on l'arrête ----
const LEG = 12;
let both = false, leg = 0, opened = ['', 0];
const lead = k => { const d = G() && Engine.next(G()); if (!d) return; leg = k; Player.toggle(String(d.pair[k]), song(d.pair[k])); };
const onDuel = () => {
  const g = G(), k = (g.uid || g.name) + ':' + g.log.length + ':' + (g.turn || 0); if (k === opened[0]) return;
  opened = [k, Date.now()]; if (both && !reveal) setTimeout(() => { if (both && app.dataset.view === 'duel' && opened[0] === k && Player.state.key === null) lead(0); }, 350);
};
setInterval(() => {
  const v = document.querySelector('button.vs'); if (!v || busy) return; const d = G() && Engine.next(G()), p = Player.state; if (!d) return;
  const on = both && p.key === String(d.pair[leg]) && ['playing', 'loading'].includes(p.status);
  if (both && p.key === String(d.pair[leg]) && p.status === 'failed' && !leg) lead(1);
  else if (on && p.status === 'playing' && Player.time >= LEG) { if (leg) Player.stop(); else lead(1); }
  else if (both && p.key !== null && p.key !== String(d.pair[leg])) both = false; // l'autre chanson a été lancée à la main
  v.classList.toggle('on', on); v.style.setProperty('--leg', on ? ((leg + Math.min(1, Player.time / LEG)) / 2).toFixed(3) : 0);
}, 200);

// Entrée de tour : une seule fois par tour et par partie.
const announce = () => {
  const g = G(), d = Engine.next(g), n = g.wins[d.r].length, k = (g.uid || g.name) + ':' + d.r + ':' + n; if (k === round) return; round = k;
  const gr = Covers.grounds(...d.pair.map(song)); Fx.splash(Engine.roundName(g, d.r), n === 1 ? 'Il n’en restera qu’une' : d.r ? `${n} duels` : `${g.name}, ${n} duels`, d.pair.map((i, j) => [Covers.svg(song(i)), gr[j]]), n === 1);
};
const site = () => (location.host + location.pathname).replace(/\/(index\.html)?$/, '');
const champStory = () => {
  const g = G(), x = song(Engine.champion(g)), [bg, fg] = Covers.ground(x).match(/#\w+/g), st = g.remote && (guest() ? g.stats : Engine.stats(g)), p = st?.pairs?.[0], who = i => st.players[i][1];
  return { bg, fg, art: x, next: chasers(g).map(l => song(l[0])), top: (g.remote ? 'Notre champion, ' : 'Mon champion, ') + g.name, title: x[0], sub: x[1], url: site(), pct: p ? { faces: [[who(p[0]), p[0]], [who(p[1]), p[1]]], value: pct(p), text: `${who(p[0])} et ${who(p[1])}, les plus compatibles` } : null };
};
const count = () => { const n = Engine.parse(document.getElementById('ltext').value).length, el = document.getElementById('count'); el.textContent = n > 128 ? `${n} titres : 128 au maximum.` : n ? `${n} titre${n > 1 ? 's' : ''}` : 'De 2 à 128 titres.'; };

let crowned = null; // la page du champion garde la couleur sur laquelle la finale s'est terminée
const finish = (side, wait) => {
  if (busy) return; busy = true; Fx.sfx('hit'); const g = S.game, d = Engine.next(g); if (!g.remote && opened[1]) (g.times ||= {})[d.r + '-' + d.m] = Math.min(90000, Date.now() - opened[1]);
  document.querySelectorAll('.side').forEach(e => e.classList.add(+e.dataset.side === side ? 'won' : 'lost'));
  const zone = document.querySelector('.arena'), win = document.querySelector('.side.won');
  if (win) flow = win.getAttribute('style'); crowned = S.game.uid;
  if (win && !hosting() && !Fx.calm()) { const z = zone.getBoundingClientRect(), a = win.querySelector('.art').getBoundingClientRect(); zone.style.cssText = flow; zone.classList.add('take'); Fx.flood(zone, flow, a.left - z.left + a.width / 2, a.top - z.top + a.height / 2); }
  setTimeout(() => {
    busy = false; reveal = null; if (S.game !== g) return; S.game.cast = []; Engine.choose(S.game, side); S.game.turn = (S.game.turn || 0) + 1; clearVote(); clock();
    if (!Engine.next(S.game)) {
      const x = song(Engine.champion(S.game));
      S.game.stamp = Date.now();
      S.champs = [{ id: S.game.stamp, title: x[0], artist: x[1], list: S.game.name, date: new Date().toLocaleDateString('fr-FR') }, ...S.champs].slice(0, 30);
    }
    if (S.view === 'duel') go(Engine.next(S.game) ? 'duel' : 'champ'); else { save(); render(); } tell(); // parti ailleurs entre-temps : on ne le ramène pas de force
  }, wait || (Fx.calm() ? 300 : d.r === g.wins.length - 1 ? 640 : 420));
};

// ---- Salon à distance ----
const turnKey = g => g.uid + ':' + (g.turn || 0);
const left = id => (S.game?.remote ? Engine.jokersLeft(S.game, id) : 0);
const voters = () => (guest() ? live?.people || [] : [{ id: S.me.id, name: S.me.name || 'Hôte', voted: myVote !== null, left: left(S.me.id) }, ...[...people].map(([id, p]) => ({ id, name: p.name, voted: S.game?.remote && p.key === turnKey(S.game) && p.v !== null, left: left(id) }))]);
const TINT = ['#ffb8cf', '#ffd36b', '#a9d4f5', '#d6e86a', '#ff9a78', '#bfe3d0', '#f2ddc0', '#8fd6d2'];
const face1 = (name, i) => `<span class="av" style="--a:${TINT[i % TINT.length]}" aria-hidden="true">${esc(([...name.trim()][0] || '?').toUpperCase())}</span>`;
const seat = name => Math.max(0, voters().findIndex(p => p.name === name));
const put = (sel, html) => document.querySelectorAll(sel).forEach(e => { if (e._h !== html) { e._h = html; e.innerHTML = html; } });
// Barre du bas : elle monte quand on fait un premier choix.
const fillBar = (sel, html) => { const e = document.querySelector(sel), was = e?.innerHTML; put(sel, html); if (e && !was && html && !Fx.calm()) e.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.32,.72,0,1)' }); };
const inLobby = () => S.view === 'lobby' || S.view === 'btset';
const peopleList = () => sided() ? BT.sides(guest() ? voters() : crowd(), sided()) : voters().map((p, i) => `<li>${face1(p.name, i)}<span>${esc(p.name)}${p.id === S.me.id ? ' (toi)' : ''}</span></li>`).join('') + (inLobby() && !people.size ? '<li class="empty"><span class="av" aria-hidden="true">+</span><span>Ton ami</span></li>' : '');
const ballots = () => voters().map((p, i) => face1(p.name, i).replace('class="av"', `class="av${p.voted ? ' in' : ''}"`)).join('');
const inviteUrl = () => location.origin + location.pathname + '#' + (isTv() && !live ? 'tele-' : '') + S.room.code; // télé sans partie : celui qui scanne devient le maître du jeu
// Le dessin du QR code n'est chargé que pour un salon.
let drawer = null;
const needQr = () => { drawer ||= new Promise((ok, no) => { const e = document.createElement('script'); e.src = document.querySelector('meta[name=qr]').content; e.onload = ok; e.onerror = () => { e.remove(); drawer = null; no(); }; document.head.append(e); }); drawer.then(() => document.querySelectorAll('.qr:empty').forEach(e => { e.innerHTML = qr(inviteUrl()); }), () => {}); };
const qr = url => { if (typeof qrcode === 'undefined') { needQr(); return ''; } const q = qrcode(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(); let d = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`; return `<svg viewBox="-3 -3 ${n + 6} ${n + 6}" shape-rendering="crispEdges"><path d="${d}"/></svg>`; };
const stateText = () => {
  if (!Room.online) return Date.now() - since > 15000 ? 'Connexion impossible. Vérifie ton réseau.' : 'Connexion…';
  if (isTv() && !live) return S.room.asked && Date.now() - since > 12000 ? 'Partie introuvable. Vérifie le code affiché sur le téléphone.' : S.room.asked ? 'Recherche de la partie…' : '';
  if (S.room?.first) return Date.now() - since > 12000 ? 'Télé introuvable. Vérifie qu’elle affiche toujours ce code.' : 'Liaison avec la télé…';
  if (guest() && !live) return Date.now() - since > 12000 ? 'Partie introuvable. Vérifie le code, et que l’hôte a la page ouverte.' : 'Recherche de la partie…';
  if (guest() && live.quiet >= 4) return 'L’hôte ne répond plus. Il revient peut-être bientôt.';
  if (guest() && live.pick) return `${(live.people[0]?.name || 'Hôte').replace(/^Hôte$/, 'L’hôte')} choisit ${live.kind === 'blind' ? 'la musique' : 'la suite'}…`;
  if (isTv() && !live.game) return live.people.length > 1 ? 'Tout le monde est là ?' : 'Les joueurs apparaissent ici dès qu’ils entrent.';
  if (guest() && !live.game) return `Attends que ${(live.people[0]?.name || 'Hôte').replace(/^Hôte$/, 'l’hôte')} lance ${live.kind === 'blind' ? 'la partie' : 'le tournoi'}.`;
  if (inLobby()) return people.size ? 'Tout le monde est là ? Appuie sur Commencer.' : 'Ils apparaîtront ici dès qu’ils entrent.';
  const rv = guest() ? live.reveal : reveal, all = voters(), n = all.filter(p => p.voted).length;
  if (rv) {
    const c = rv.names.map(l => l.length), who = rv.names[rv.side].filter((_, i) => rv.dbl[rv.side][i]);
    if (!(c[0] + c[1])) return 'Aucun vote, le sort a choisi.';
    if (rv.tie) return 'Égalité, le sort a choisi.';
    if (who.length && c[rv.side] <= c[1 - rv.side]) return `Le vote double de ${who.join(' et ')} change tout !`;
    return c[rv.side] > 1 && !c[1 - rv.side] ? 'Unanimité !' : 'La gagnante passe au tour suivant.';
  }
  if (isTv()) return n ? `${n} vote${n > 1 ? 's' : ''} sur ${all.length}.` : 'Votez sur vos téléphones.';
  const mine = (guest() ? myVote?.v ?? null : myVote) !== null, wait = all.filter(p => !p.voted && p.id !== S.me.id).map(p => p.name);
  if (!mine) return dbl ? 'Ton prochain vote compte double.' : 'Touche ta chanson préférée.';
  return wait.length ? `On attend ${wait.length > 2 ? wait.length + ' joueurs' : wait.join(' et ')}.` : 'Tout le monde a voté.';
};
// Un seul bouton à la fois : vote double avant de voter, puis « Clore le vote » pour l'hôte s'il manque quelqu'un.
const action = () => {
  if (isTv() || (guest() ? live.reveal : reveal)) return '';
  const all = voters(), me = all.find(p => p.id === S.me.id), mine = (guest() ? myVote?.v ?? null : myVote) !== null;
  if (mine) return !guest() && all.some(p => !p.voted) ? '<button data-do="endVote">Clore le vote</button>' : '';
  return me?.left > 0 ? `<button class="dbl" data-do="joker" aria-pressed="${dbl}" aria-label="Vote double, il t’en reste ${me.left}"><span class="x2">×2</span>${dbl ? 'Activé' : `Reste ${me.left}`}</button>` : '';
};
const marks = () => {
  if (!guest() && !hosting()) return;
  const rv = guest() ? live?.reveal : reveal, mine = guest() ? (live?.game && myVote?.key === turnKey(live.game) ? myVote.v : null) : myVote;
  if (rv) { const c = rv.names.map((l, k) => l.reduce((n, _, i) => n + (rv.dbl[k][i] ? 2 : 1), 0)); document.querySelector('.arena')?.style.setProperty('--w', (1.3 + 2 * (c[rv.side] || 1) / (c[0] + c[1] || 1)).toFixed(2)); } // la frontière bascule selon l'écart des votes
  document.querySelectorAll('.side').forEach(e => { const k = +e.dataset.side; e.classList.toggle('mine', !rv && mine === k); e.classList.toggle('won', !!rv && rv.side === k); e.classList.toggle('lost', !!rv && rv.side !== k); });
  document.querySelectorAll('[data-vote]').forEach(e => { const k = +e.dataset.vote; e.innerHTML = rv ? `<span class="faces">${rv.names[k].map(n => face1(n, seat(n))).join('')}</span>${rv.names[k].length ? rv.names[k].map((n, i) => esc(n) + (rv.dbl[k][i] ? ' <b class="x2">×2</b>' : '')).join(', ') : 'Aucun vote'}` : mine === k ? (dbl ? 'Ton choix, compte double' : 'Ton choix') : ''; });
};
const patch = () => { document.querySelectorAll('[data-state]').forEach(e => { const t = stateText(); if (e.textContent !== t) e.textContent = t; }); put('[data-people]', peopleList()); if (S.room?.open) put('[data-crew]', crew()); if (inLobby() && S.room) { put('[data-foot]', salonFoot()); put('[data-dock]', people.size ? Fx.dock() : ''); } document.querySelectorAll('[data-ballots]').forEach(e => { e.innerHTML = ballots(); }); document.querySelectorAll('[data-act]').forEach(e => { const h = action(); if (e.dataset.h !== h) { e.dataset.h = h; e.innerHTML = h; } }); marks(); };
const pack = g => ({ name: g.name, songs: g.songs, slots: g.slots, wins: g.wins, scores: g.scores, done: g.log.length, uid: g.uid, turn: g.turn || 0, stats: Engine.next(g) ? null : Engine.stats(g) });
// Hôte : envoie l'état complet à chaque changement, puis régulièrement au cas où un message se perd.
const tell = () => { if (S.room?.role === 'host' && S.room.kind === 'blind') { const n = BT.teams(), T = n ? BT.spots(n) : {}; return Room.send({ t: 'st', kind: 'blind', rule: S.btSet?.game || 'classic', buz: BT.buz(), teams: n, list: BT.name(), game: null, bt: S.bt ? BT.pub() : null, people: voters().map(p => ({ ...p, team: T[p.id] || 0 })), reveal: null, pick: ['home', 'themes'].includes(S.view) && !S.bt }); } if (S.room?.role === 'host') Room.send({ t: 'st', pick: ['home', 'themes'].includes(S.view) && !!S.room.open, list: S.room.open || !S.game?.remote ? S.setup?.name : S.game.name, game: S.room.open || !S.game?.remote ? null : pack(S.game), people: voters(), reveal, left: due ? Math.max(1, due - Date.now()) : 0, count: S.setup ? (S.setup.size && S.setup.size < S.setup.songs.length ? S.setup.size : S.setup.songs.length) : 0 }); };
const hello = () => Room.send(S.room?.first ? { t: 'hi', first: 1 } : isTv() ? { t: 'hi', tv: 1 } : { t: 'hi', side: S.side, bz: S.me.bz ?? null, name: S.me.name, vote: myVote, bt: BT.outbox() });
const last = new Map(); // dernière réaction de chacun
const text = (s, n) => String(s ?? '').slice(0, n);
// Les données d'un autre téléphone sont vérifiées avant usage.
const unpack = m => {
  const int = (v, max) => (Number.isInteger(v) && v >= 0 && v < max ? v : null);
  let game = null;
  if (m.game) {
    const q = m.game, songs = q.songs.slice(0, 128).map(s => [text(s[0], 200), text(s[1], 200)]), n = songs.length, size = 2 ** Math.ceil(Math.log2(n));
    if (n < 2 || q.slots.length !== size) throw 0;
    const wins = []; for (let k = size / 2, i = 0; k >= 1; k /= 2, i++) { if (q.wins[i].length !== k) throw 0; wins.push(q.wins[i].map(v => int(v, n))); }
    const scores = {}; for (const [k, v] of Object.entries(q.scores || {})) if (/^\d+-\d+$/.test(k)) scores[k] = [+v[0] || 0, +v[1] || 0];
    game = { name: text(q.name, 80), songs, slots: q.slots.map(v => int(v, n)), wins, scores, log: Array(int(q.done, 128) || 0).fill(0), tally: [0, 0], uid: text(q.uid, 40), turn: int(q.turn, 1e6) || 0, votes: true, remote: true };
    if (!Engine.next(game) && Engine.champion(game) === null) throw 0;
    if (q.stats) {
      const pl = q.stats.players.slice(0, 40).map(p => [text(p[0], 40), text(p[1], 20)]), c = pl.length, need = v => { if (int(v, 1e6) === null) throw 0; return v; }, at = v => { if (int(v, c) === null) throw 0; return v; }, rate = (x, y) => { if (!need(y) || need(x) > y) throw 0; return [x, y]; };
      game.stats = { players: pl, pairs: q.stats.pairs.slice(0, 800).map(p => [at(p[0]), at(p[1]), ...rate(p[2], p[3])]), follow: pl.map((_, i) => rate(...q.stats.follow[i])), split: q.stats.split.slice(0, 4).map(s => { if (int(s[0], n) === null || int(s[1], n) === null) throw 0; return [s[0], s[1], s[2].slice(0, 40).map(at), s[3].slice(0, 40).map(at)]; }) };
    }
    const d = Engine.next(game); if (d && d.pair.some(v => v === null)) throw 0;
  }
  const rv = m.reveal && { side: m.reveal.side ? 1 : 0, tie: !!m.reveal.tie, names: [0, 1].map(k => m.reveal.names[k].slice(0, 40).map(s => text(s, 20))), dbl: [0, 1].map(k => (m.reveal.dbl?.[k] || []).slice(0, 40).map(Boolean)) };
  return { rule: ['flash', 'frise', 'soiree'].includes(m.rule) ? m.rule : 'classic', buz: !!m.buz, teams: int(m.teams, 5) || 0, pick: !!m.pick, kind: m.kind === 'blind' ? 'blind' : 'duel', bt: m.bt ? BT.unpack(m.bt) : null, host: text(m.id, 40), list: text(m.list, 80), game, reveal: rv || null, people: m.people.slice(0, 40).map(p => ({ id: text(p.id, 40), name: text(p.name, 20), voted: !!p.voted, left: int(p.left, 9) || 0, team: int(p.team, 4) || 0 })), left: int(m.left, 120001) || 0, count: int(m.count, 129) || 32 };
};
const heard = m => {
  if (typeof m.id !== 'string' || !/^[0-9a-f]{16}$/.test(m.id)) return; // forme de Room.uid()
  if (m.t === 'bz') return BT.buzzed?.(m);
  if (m.t === 're') { const k = String(m.id), now = Date.now(); if (Number.isInteger(m.e) && (guest() ? live : people.has(k)) && now - (last.get(k) || 0) > 150) { last.set(k, now); Fx.fly(m.e, text(m.name, 20)); } return; }
  if (S.room?.role === 'host') {
    if (m.t === 'bye') { people.delete(m.id); screens.delete(m.id); patch(); tell(); return settle(); }
    if (m.t === 'hi' && m.first) return tell(); // il croyait la télé libre : il verra que la partie existe
    if (m.t === 'hi' && m.tv) { const fresh = !screens.size; if (screens.size > 3 && !screens.has(m.id)) return; screens.set(m.id, 0); if (fresh) { if (S.room.kind === 'blind') BT.useTv(); if (S.view === 'btset') render(); put('[data-tv]', tvText()); if (S.view === 'relier') acts.retour(); else if (S.view === 'lobby') render(); } return tell(); }
    if (m.t !== 'hi' || (!people.has(m.id) && people.size >= 30)) return;
    const old = people.get(m.id), v = m.vote && [0, 1].includes(m.vote.v) ? m.vote : null;
    const p = { name: text(m.name, 20) || 'Invité', key: v ? text(v.key, 60) : null, v: v ? v.v : null, x: !!v?.x, missed: 0, bz: Number.isInteger(m.bz) && m.bz >= 0 && m.bz < Fx.NOISES.length ? m.bz : null, side: [0, 1, 2, 3].includes(m.side) ? m.side : null }; if (p.side !== null && p.side !== old?.side) BT.shift({ [m.id]: p.side });
    people.set(m.id, p); if (S.bt && !S.bt.solo) BT.heard(m.id, m.bt);
    if (!old || old.name !== p.name || old.key !== p.key || old.v !== p.v || old.x !== p.x || old.side !== p.side) { patch(); tell(); settle(); }
    return;
  }
  if (S.room?.role !== 'guest') return;
  // Télé qui attend : elle nomme maître du jeu le premier qui la scanne, ou rejoint la partie qu'un téléphone lui indique.
  if (isTv() && !live) {
    if (m.t === 'hi' && m.first) { if (boss[0] !== m.id && Date.now() - boss[1] < 15000) return; boss = [m.id, Date.now()]; return Room.send({ t: 'chef', to: m.id }); }
    if (m.t === 'tv' && Room.clean(m.to).length === 6) return show(Room.clean(m.to));
  }
  if (S.room.first) {
    if (m.t === 'chef' && m.to === S.me.id) { const code = S.room.code; S.room = null; S.tab = 'blind'; openRoom('blind', code); return go('themes'); }
    if (m.t === 'st') { joinCode = S.room.code; invited = true; S.room = null; Room.leave(); return go('join'); }
    return;
  }
  if (isTv() && m.t === 'end' && m.id === live?.host) return show('');
  if (m.t === 'end' && m.id === live?.host) { closed = 'L’hôte a fermé la partie.'; joinCode = ''; invited = false; return quit(false); }
  if (m.t !== 'st' || (live && live.host !== m.id && live.quiet < 4)) return;
  let nx; try { nx = unpack(m); } catch { return; }
  const keyOf = l => (l.bt ? 'bt' + l.bt.uid + (l.bt.phase === 'end') + (l.bt.phase === 'round') + l.bt.rnd.i : l.game ? turnKey(l.game) : 'lobby' + l.kind + l.list + l.pick + l.count + l.teams + l.rule + l.buz), before = live && keyOf(live), now = keyOf(nx);
  if (nx.game && nx.reveal && live?.game) { const d = Engine.next(live.game); if (d) flow = Covers.grounds(...d.pair.map(i => live.game.songs[i]))[nx.reveal.side]; }
  live = { ...nx, quiet: 0 }; due = nx.left ? Date.now() + nx.left : 0;
  if (nx.bt) BT.receive(nx.bt); else BT.hush();
  if (before === now) { BT.patch(); return patch(); }
  clearVote(); if (nx.game && !nx.reveal && backVote(nx.game)) hello(); if (Player.state.key !== null) Player.stop();
  if (nx.game && !Engine.next(nx.game)) tab = null;
  if (S.view === 'room') { render(); if (!tab) scrollTo(0, 0); }
};
// Hôte : dès que tous les présents ont voté, on montre le résultat.
const settle = force => {
  if (!hosting() || S.room.open || busy || !Engine.next(S.game)) return; // même si l'hôte regarde le tableau ou l'accueil
  if (!force && Date.now() - since < 8000) return; // juste après un rechargement, les invités ne sont pas encore revenus
  const g = S.game, all = voters(); if (!force && !all.every(p => p.voted)) return;
  const names = [[], []], twice = [[], []], w = [0, 0], d = Engine.next(g), votes = {}; g.names ||= {}; g.ballots ||= {};
  const cast = (id, name, v, x) => { x = x && left(id) > 0; names[v].push(name); twice[v].push(x); w[v] += x ? 2 : 1; votes[id] = [v, +x]; g.names[id] = name; };
  if (myVote !== null) cast(S.me.id, all[0].name, myVote, dbl);
  people.forEach((p, id) => { if (p.key === turnKey(g) && p.v !== null) cast(id, p.name, p.v, p.x); });
  g.ballots[d.r + '-' + d.m] = votes; due = 0;
  const [a, b] = w, side = a === b ? +(Math.random() < .5) : +(b > a);
  g.tally = [a, b]; reveal = { side, tie: a === b, names, dbl: twice }; finish(side, 2600); patch(); tell();
};
// Le vote est gardé : un rechargement en plein duel ne le perd plus.
const keepVote = () => { const g = G(), m = guest() ? myVote : { key: g && turnKey(g), v: myVote, x: dbl }; S.vote = m?.v === null || !m ? null : { ...m }; save(); };
const backVote = g => { if (!g || S.vote?.key !== turnKey(g) || ![0, 1].includes(S.vote.v)) return false; myVote = guest() ? { ...S.vote } : S.vote.v; dbl = !!S.vote.x; return true; };
const connect = () => { since = Date.now(); live = null; tab = null; clearVote(); if (hosting()) backVote(S.game); reveal = null; people.clear(); screens.clear(); clock(); Room.join(S.room.code, S.me.id, heard, () => { patch(); if (Room.online) S.room?.role === 'host' ? tell() : hello(); }); };
// Cet écran devient une télé. Sans code, il en invente un et attend qu'un téléphone le scanne.
const show = code => { S.room = { code: code || Room.newCode(), role: 'guest', tv: true, asked: !!code }; closed = ''; boss = ['', 0]; connect(); go('room'); };
// Ce téléphone a scanné une télé (ou écrit son code). Son salon déjà ouvert s'y affiche ; sinon il en devient le maître du jeu.
const pair = code => {
  if (S.room?.role === 'host') { Room.whisper(code, S.me.id, { t: 'tv', to: S.room.code }); return true; }
  if (S.room) Room.send({ t: 'bye' }); S.room = { code, role: 'guest', first: true }; closed = ''; connect(); go('room'); return false;
};
const quit = (say = true) => { if (say) Room.send({ t: 'bye' }); setTimeout(((c) => () => { if (!S.room) Room.leave(); })(), 250); S.room = null; live = null; tab = null; clearVote(); history.replaceState(null, '', location.pathname); go(closed ? 'join' : 'home'); };
const closeRoom = () => { if (S.room) { Room.send({ t: 'end' }); setTimeout(() => { if (!S.room) Room.leave(); }, 250); } S.room = null; people.clear(); if (S.game?.remote) S.game = null; };
setInterval(() => {
  if (!S.room) return;
  if (S.room.role === 'guest') { if (live) live.quiet++; hello(); }
  else { people.forEach((p, id) => { if (++p.missed > 5) people.delete(id); }); screens.forEach((n, id) => { if (n > 4) { screens.delete(id); put('[data-tv]', tvText()); } else screens.set(id, n + 1); }); tell(); settle(); }
  patch();
}, 3000);
setInterval(() => {
  const s = due ? Math.max(0, Math.ceil((due - Date.now()) / 1000)) : 0;
  document.querySelectorAll('[data-clock]').forEach(e => { const t = due ? ` · ${s} s` : ''; if (e.textContent !== t) e.textContent = t; });
  if (due && !s && hosting()) { if (Room.online) settle(true); else due = Date.now() + 5000; }
}, 250);

// Liste choisie à l'accueil, copiée dans les réglages.
const load = votes => { const l = listOf(S.pick), songs = l && (l.theme ? Engine.sample(l.songs, 64, undefined, S.played) : l.songs).map(x => x.slice(0, 2)); if (l) S.setup = { id: l.id, name: l.name, songs, theme: l.theme || '', custom: !l.zone && !l.theme, size: l.theme && songs.length > 32 ? 32 : 0, timer: S.setup?.timer || 0, random: false, votes }; };
const start = s => {
  const n = s.size && s.size < s.songs.length ? s.size : s.songs.length;
  const far = +s.votes === 2;
  if (!far && S.room) closeRoom();
  // Un thème est tiré au sort : on remet les chansons par popularité pour que les plus gros tubes se croisent à la fin.
  const top = new Map((LIBRARY[s.theme] || []).map((x, i) => [x[0] + '|' + x[1], i])), list = s.songs.slice(0, n); if (top.size) list.sort((a, b) => top.get(a.join('|')) - top.get(b.join('|')));
  S.game = Engine.create(s.name, list, { random: s.random, votes: +s.votes > 0 });
  S.game.ranked = !s.custom && s.id !== 'b-mix'; both = false; opened = ['', 0]; S.played = [...list.map(x => (x[0] + '|' + x[1]).toLowerCase()), ...S.played].slice(0, 200);
  if (far) { Object.assign(S.game, { remote: true, uid: Room.uid(), turn: 0, timer: s.timer || 0, ballots: {}, names: {} }); S.room.open = false; clearVote(); reveal = null; }
  clock(); go('duel'); tell();
};
const openRoom = (kind, code) => { if (S.room?.role !== 'host') { if (S.room) Room.send({ t: 'bye' }); S.room = { code: code || Room.newCode(), role: 'host' }; S.room.kind = kind; S.room.open = true; connect(); } S.room.kind = kind; S.room.open = true; S.bt = null; if (S.game?.remote) S.game = null; };
const arm = k => { if (armed === k) return true; armed = k; render(); return false; };

let voted = 0; // heure du dernier vote sur ce téléphone
const acts = {
  home: () => go('home'), duel: () => go('duel'), table: () => { if (!guest()) return go('table'); tab = 'table'; render(); scrollTo(0, 0); }, champ: () => go('champ'),
  // Un thème tiré au sort, et la partie démarre aussitôt.
  surprise: () => {
    const l = THEMES.filter(t => t.g !== 'y' && t.k !== 'noel' && LIBRARY[t.k].length >= 40), t = l[Math.floor(Math.random() * l.length)];
    if (S.room && !arm('surprise')) return;
    if (S.tab === 'blind' && !window.claude) return BT.surprise(t.k);
    if (S.game && !S.game.remote && S.game.log.length && Engine.next(S.game) && !arm('surprise')) return;
    S.pick = 't:' + t.k; load(0); S.setup.size = 16; start(S.setup);
  },
  hear: b => { const x = tracks.get(b.dataset.key); if (x) Player.toggle(b.dataset.key, x.slice(0, 2)); },
  both: () => { S.sawBoth = true; listened = true; document.querySelector('.tip')?.remove(); if (both && Player.state.key !== null) { both = false; Player.stop(); } else { both = true; const d = Engine.next(G()), k = d && ['playing', 'loading'].includes(Player.state.status) ? d.pair.findIndex(i => String(i) === Player.state.key) : -1; if (k < 0) lead(0); else leg = k; /* déjà lancée à la main : on continue avec elle */ } save(); },
  play: b => { both = false; listened = true; const k = b.dataset.key; Player.toggle(k, song(+k)); },
  choose: b => { S.pick = S.pick === b.dataset.id ? '' : b.dataset.id; save(); document.querySelectorAll('.theme[data-id]').forEach(e => e.setAttribute('aria-pressed', e.dataset.id === S.pick)); BR.marks(pickOn); fillBar('[data-duelbar]', duelBar()); },
  spin: () => BR.spin(),
  prendre: b => { picked = picked === b.dataset.k ? '' : b.dataset.k; if (picked) { if (S.tab === 'blind') BT.take(picked); else S.pick = 't:' + picked; save(); } document.querySelectorAll('.theme[data-do=prendre]').forEach(e => e.setAttribute('aria-pressed', e.dataset.k === picked)); put('[data-avec]', avec()); if (picked) document.querySelector('.doors')?.scrollIntoView({ block: 'center', behavior: Fx.calm() ? 'auto' : 'smooth' }); },
  who: b => { S.who = b.dataset.v; const k = picked, alone = S.who === 'solo'; picked = ''; if (!k) return go('themes'); if (S.tab === 'blind') return BT.acts[alone ? 'btsolo' : 'btroom'](); acts[alone ? 'solo' : 'invite'](); }, themes: () => { if (S.room) { S.room.open = true; S.bt = null; } go('themes'); tell(); }, tele: () => { if (!wide()) return go('relier'); if (S.room) closeRoom(); show(''); document.documentElement.requestFullscreen?.().catch(() => {}); },
  relier: () => go('relier'), retour: () => go(S.room?.role === 'host' ? (S.room.kind === 'blind' ? 'btset' : S.setup ? 'lobby' : 'home') : 'home'),
  shelf: b => { S.shelf = b.dataset.v; query = ''; save(); render(); const r = document.querySelector('.onglets [aria-pressed=true]'); r?.parentNode.scrollTo({ left: r.offsetLeft - 60 }); },
  // Un seul appui : la partie repart avec les derniers réglages.
  fast: () => {
    if (S.tab === 'blind' && !window.claude) { if (S.room) openRoom('blind'); return BT.acts.btagain(); }
    if (S.game && !S.game.remote && S.game.log.length && Engine.next(S.game) && !arm('fast')) return;
    load(S.room ? 2 : 0); if (S.room) openRoom('duel'); start(S.setup);
  },
  other: () => { if (S.game?.remote) S.game = null; S.who = S.room ? 'room' : 'solo'; if (S.room) S.room.open = true; S.tab = 'duel'; go('themes'); tell(); },
  rank: () => go('rank'), unrank: () => { S.game.extra.pop(); save(); render(); },
  better: b => { if (busy) return; const g = S.game, k = +b.dataset.k, { ask } = Engine.top(g, 10, g.extra); busy = true; Fx.sfx('hit'); document.querySelectorAll('.side').forEach(e => e.classList.add(+e.dataset.side === k ? 'won' : 'lost')); setTimeout(() => { busy = false; if (S.game !== g || S.view !== 'rank') return; (g.extra ||= []).push([ask[k], ask[1 - k]]); if (Player.state.key !== null) Player.stop(); save(); render(); if (S.view === 'champ') document.querySelector('.ten')?.scrollIntoView({ block: 'center' }); }, Fx.calm() ? 120 : 340); },
  redraw: () => { S.setup.songs = Engine.sample(LIBRARY[S.setup.theme], 64, undefined, [...S.played, ...S.setup.songs.map(x => x.join('|').toLowerCase())]).map(x => x.slice(0, 2)); save(); render(); tell(); if (!Fx.calm()) document.querySelectorAll('.strip .cover').forEach((e, i) => e.animate([{ transform: 'perspective(500px) rotateY(88deg)' }, { transform: 'none' }], { duration: 380, delay: i * 45, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' })); },
  solo: () => { if (S.room) { if (!arm('solo')) return; closeRoom(); } load(0); go('setup'); },
  invite: () => { if (hosting() && !S.room.open && Engine.next(S.game) && !arm('invite')) return; load(2); openRoom('duel'); go('lobby'); tell(); },
  // Retour à l'accueil sans fermer le salon : les amis restent connectés et voient que l'hôte choisit.
  change: () => { S.bt = null; if (S.game?.remote) S.game = null; if (S.room) { S.room.open = true; S.tab = S.room.kind === 'blind' ? 'blind' : 'duel'; } go('home'); tell(); },
  titles: () => { titles = !titles; render(); },
  sfx: () => { S.sfx = !S.sfx; save(); render(); Fx.sfx('good'); },
  react: b => { if (!S.room || Date.now() - (last.get('me') || 0) < 200) return; last.set('me', Date.now()); Fx.fly(+b.dataset.e, 'Toi'); Room.send({ t: 're', e: +b.dataset.e, name: S.me.name || 'Hôte' }); },
  image: async b => { b.textContent = 'Un instant…'; note = await Fx.share(); if (b.isConnected) b.textContent = note || 'Partager en image'; note = ''; },
  cut: b => { S.setup.songs.splice(+b.dataset.i, 1); save(); render(); tell(); },
  code: () => { invited = false; joinCode = ''; closed = ''; go('join'); },
  start: () => start(S.setup), begin: () => start(S.setup),
  closeRoom: () => { if (people.size && !arm('closeRoom')) return; closeRoom(); go('home'); },
  quit: () => { closed = ''; quit(); },
  untable: () => { tab = null; render(); scrollTo(0, 0); },
  round: b => document.querySelectorAll('.col')[+b.dataset.r].querySelector('li').scrollIntoView({ block: 'center', inline: 'center', behavior: Fx.calm() ? 'auto' : 'smooth' }),
  endVote: () => settle(true),
  joker: () => { dbl = !dbl; patch(); },
  share: async () => {
    const url = inviteUrl();
    try { if (navigator.share) await navigator.share({ title: 'Duel de tubes', text: `${S.room.kind === 'blind' ? 'Blind test ! Viens me battre' : 'Viens départager les tubes avec moi'}. Ouvre le lien et écris ton prénom.`, url }); else { await navigator.clipboard.writeText(url); note = 'Lien copié'; render(); } }
    catch (e) { if (e?.name !== 'AbortError') { note = 'Donne-leur le code'; render(); } }
  },
  again: () => { S.game.remote && S.setup ? acts.replay() : S.setup ? go('setup') : start({ ...S.game }); },
  replay: () => { openRoom('duel'); go('lobby'); tell(); },
  drop: () => { if (arm('drop')) { if (S.game.remote) closeRoom(); S.game = null; go('home'); } },
  forget: () => { if (arm('forget')) { S.custom = S.custom.filter(l => l.id !== S.setup.id); S.setup = null; go('home'); } },
  pick: b => {
    const k = +b.dataset.k; if (isTv()) return;
    if (guest()) { if (live.reveal) return; myVote = { key: turnKey(live.game), v: k, x: dbl }; keepVote(); patch(); return hello(); }
    if (busy) return;
    if (hosting()) { myVote = k; keepVote(); patch(); tell(); return settle(); }
    if (!S.game.votes) return finish(k); const now = Date.now(); if (now - voted < 260) return; voted = now; /* double appui : un seul vote */ S.game.tally[k]++; (S.game.cast ||= []).push(k); save(); render(); },
  close: () => finish(S.game.tally[0] > S.game.tally[1] ? 0 : 1),
  luck: () => finish(Math.random() < .5 ? 0 : 1),
  undo: () => {
    if (busy) return; const g = S.game;
    if (g.tally[0] + g.tally[1]) { const k = g.cast?.pop(); if (g.tally[k]) g.tally[k]--; else g.tally = [0, 0]; save(); return render(); } // un vote à la fois
    if (!Engine.next(g)) S.champs = S.champs.filter(c => c.id !== g.stamp);
    Engine.undo(g); g.extra = []; g.turn = (g.turn || 0) + 1; clearVote(); clock(); go('duel'); tell();
  },
  copy: async () => {
    const x = song(Engine.champion(G())), g = G(), st = g.remote && (guest() ? g.stats : Engine.stats(g)), p = st && st.pairs[0];
    try { await navigator.clipboard.writeText(`Mon champion « ${G().name} » : ${x[0]}${x[1] ? ' – ' + x[1] : ''}${p ? `\n${st.players[p[0]][1]} et ${st.players[p[1]][1]} : ${pct(p)} % compatibles` : ''}`); note = 'Copié'; } catch { note = 'Copie refusée'; }
    render();
  }
};
const BR = Browse({ S: () => S, esc, save, card });
const BT = BlindUI({ tv: isTv, screens: () => screens.size, crowd, BR, S: () => S, esc, text, people, guest, live: () => live, save, go, render, tell, hello, ticket, peopleList, stateText, openRoom, closeRoom: () => closeRoom(), arm, armed: () => armed, avatar: face1, salon, seg, pickBar, fillBar, card, foot, site, heardCover });
Object.assign(acts, BT.acts);
app.addEventListener('click', e => { const b = e.target.closest('[data-do]'); if (b && !b.disabled) acts[b.dataset.do](b); });
// Clavier, sur ordinateur : une flèche choisit, espace écoute les deux. Dans les buzzers, espace buzze.
addEventListener('keydown', e => {
  const bz = e.key === ' ' && !e.repeat && !/^(INPUT|TEXTAREA|BUTTON)$/.test(e.target.tagName) && document.querySelector('.buzz:not(:disabled)'); if (bz) { e.preventDefault(); return bz.click(); }
  if (app.dataset.view !== 'duel' || e.metaKey || e.ctrlKey || e.altKey || e.repeat || /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
  const k = { ArrowLeft: 0, ArrowUp: 0, ArrowRight: 1, ArrowDown: 1 }[e.key];
  if (k !== undefined) { e.preventDefault(); document.querySelector(`.pick[data-k="${k}"]`)?.click(); } else if (e.key === ' ' && e.target === document.body) { e.preventDefault(); document.querySelector('button.vs')?.click(); }
});
app.addEventListener('change', e => { if (BT.onchange(e)) return; const n = e.target.name; if (!['size', 'random', 'votes', 'timer'].includes(n)) return; S.setup[n] = n === 'random' ? e.target.value === '1' : +e.target.value; save(); const v = e.target.value; render(); tell(); app.querySelector(`[name=${n}][value="${v}"]`)?.focus(); });
app.addEventListener('input', e => { if (e.target.id === 'hname') { S.me.name = e.target.value.trim(); if (inLobby()) { patch(); tell(); } } else if (e.target.id === 'tq') { query = e.target.value; const box = document.querySelector('[data-found]'); box.innerHTML = found(); box.hidden = !flat(query); document.querySelector('[data-shelves]').hidden = !!flat(query); Covers.fill(box); return; } else if (e.target.id === 'lname') S.draft.name = e.target.value; else if (e.target.id === 'ltext') { S.draft.text = e.target.value; count(); } else return; save(); });
app.addEventListener('submit', e => {
  e.preventDefault(); if (BT.onsubmit(e)) return;
  if (e.target.classList.contains('namer')) return document.activeElement.blur();
  if (e.target.id === 'tvlink') {
    const i = document.getElementById('tvcode'), code = Room.clean(i.value), say = t => { const e = document.getElementById('tverr'); if (e) e.textContent = t; }; if (code.length !== 6) { say('Le code fait 6 caractères.'); return i.focus(); }
    if (pair(code)) { say('Liaison avec la télé…'); setTimeout(() => say('Télé introuvable. Vérifie le code, et qu’elle l’affiche toujours.'), 9000); } return;
  }
  if (e.target.id === 'join') {
    const name = document.getElementById('jname')?.value.trim(), code = Room.clean(document.getElementById('jcode').value), err = document.getElementById('jerr');
    if (isTv()) { if (code.length !== 6) { err.textContent = 'Le code fait 6 caractères.'; return document.getElementById('jcode').focus(); } return show(code); }
    if (!name) { err.textContent = 'Écris ton prénom.'; return document.getElementById('jname').focus(); }
    if (code.length !== 6) { err.textContent = 'Le code fait 6 caractères.'; return document.getElementById('jcode').focus(); }
    if (S.room?.role === 'host' && armed !== 'join') { armed = 'join'; err.textContent = 'Ton salon sera fermé. Appuie encore pour confirmer.'; return; } // sans redessiner : la saisie reste
    if (S.room) closeRoom();
    S.me.name = name; S.room = { code, role: 'guest' }; closed = ''; connect(); return go('room');
  }
  const songs = Engine.parse(S.draft.text);
  if (songs.length < 2 || songs.length > 128) { document.getElementById('count').textContent = songs.length > 128 ? 'Retire des titres : 128 au maximum.' : 'Écris au moins 2 titres.'; return document.getElementById('ltext').focus(); }
  const l = { id: 'c' + Date.now(), name: S.draft.name.trim() || 'Ma liste', songs };
  S.custom.unshift(l); S.draft = { name: '', text: '' }; S.shelf = 'mine'; if (S.tab !== 'blind') S.pick = l.id; save(); render(); document.querySelector(`.theme[data-id="${l.id}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
});
const tvCode = () => (location.hash.match(/^#tele-([a-z0-9]{6})$/i) || [])[1]?.toUpperCase() || '';
const boot = d => { const early = app.classList.contains('early'); app.classList.remove('early'); app.classList.toggle('first', early); if (early) setTimeout(() => app.classList.remove('first'), 900);
  if (d && d.view) { S = { ...blank, ...d }; for (const k in blank) if (Array.isArray(blank[k]) && !Array.isArray(S[k])) S[k] = blank[k]; } // sauvegarde abîmée
  const scan = !window.claude && tvCode(); let wait = null;
  if (/^#tv$/i.test(location.hash) && !window.claude) { if (!S.room?.tv) S.room = { code: Room.newCode(), role: 'guest', tv: true }; S.view = 'room'; }
  else if (scan) { history.replaceState(null, '', location.pathname); if (S.room?.role === 'host') { if (S.room.code !== scan) wait = scan; } else S.room = { code: scan, role: 'guest', first: true }; }
  BT.gather(); const code = scan ? '' : Room.clean(location.hash.slice(1));
  if (window.claude) S.room = null;
  else if (code.length === 6 && S.room?.code !== code) { joinCode = code; invited = true; S.view = 'join'; }
  else if (S.room?.role === 'guest') S.view = 'room';
  else if (['join', 'create', 'relier'].includes(S.view)) S.view = 'home';
  if (S.room) connect(); if (wait) pair(wait); if (!S.room && S.game?.remote && Engine.next(S.game)) S.game = null;
  if (S.view === 'btset' && !S.room) S.bt = null;
  if (S.bt && !S.bt.plan) { S.bt = null; if (S.view === 'bt') S.view = 'home'; } // partie commencée avant une mise à jour du jeu
  // Une partie illisible ne doit jamais laisser la page vide : on l'abandonne, et on garde les listes, les records et le prénom.
  try { render(); } catch (e) { setTimeout(() => { throw e; }); Object.assign(S, { bt: null, game: null, setup: null, room: null, vote: null, view: 'home' }); render(); }
  save(); if (S.view === 'bt') BT.resume(); else if (!S.room) S.bt = null;
};
// Clavier du téléphone ouvert : l'affiche se fait plus petite pour que la réponse reste visible.
window.visualViewport?.addEventListener('resize', () => document.documentElement.classList.toggle('clavier', visualViewport.height < innerHeight * .8));
// Podium : toucher l'écran passe le suspense.
addEventListener('pointerdown', e => { if (e.target.closest?.('.champ.show')) app.classList.remove('enter'); });
addEventListener('hashchange', () => { if (/^#tv$/i.test(location.hash)) return S.room?.tv ? 0 : show(''); const s = tvCode(); if (s) { history.replaceState(null, '', location.pathname); return void pair(s); } const c = Room.clean(location.hash.slice(1)); if (c.length === 6 && c !== S.room?.code) { joinCode = c; invited = true; go('join'); } });
window.claude?.hot?.ready ? window.claude.hot.ready(boot) : boot(window.claude?.hot?.data);
}
