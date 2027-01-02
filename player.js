// Écoute d'un titre. Sur un site normal : extrait officiel de 30 s par Deezer. Dans claude.ai, le son externe est bloqué : on pilote donc le Spotify du joueur
// par son connecteur. Sinon l'écran propose les liens Spotify et YouTube.
const Player = (() => {
  const wait = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms, null))]);
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const links = s => { const q = encodeURIComponent((s[0] + ' ' + s[1]).trim()); return { spotify: 'https://open.spotify.com/search/' + q, youtube: 'https://www.youtube.com/results?search_query=' + q }; };
  const ns = window.claude?.use ? Promise.resolve(window.claude.use('mcp')).catch(() => null) : Promise.resolve(null);
  let state = { key: null, status: 'idle' }, turn = 0, notify = () => {};
  const set = s => { state = s; notify(state); };
  const call = async (tool, input) => { const m = await wait(ns, 6000); if (!m) throw { code: 'absent' }; return (await m.callTool('Spotify', tool, input)).payload; };
  const failure = p => p && (p.error || p.isError) ? JSON.stringify(p) : '';
  // Only accept a result whose title and first artist really match.
  const match = (list, [t, a]) => {
    const T = plain(t.replace(/\(.*?\)/g, '')), A = plain(a.split(/,| et | & /)[0]);
    return list.find(e => e.playback?.play_uri && plain(e.name).startsWith(T) && (!A || e.creators?.some(c => plain(c.name).includes(A) || A.includes(plain(c.name)))));
  };
  const start = async uri => {
    try { const p = await call('start_playback', { play_uri: uri }), f = failure(p); if (f) throw { message: f }; }
    catch (e) {
      if (!/NO_ACTIVE_DEVICE/i.test(JSON.stringify(e) + e?.message)) throw e;
      const d = (await call('get_devices', {}))?.devices?.[0];
      if (!d) throw { code: 'no_device' };
      const p = await call('start_playback', { play_uri: uri, target_device_id: d.id }), f = failure(p); if (f) throw { message: f };
    }
  };
  // Deezer signe ses adresses d'extrait pour quelques minutes : on la redemande à chaque écoute (JSONP).
  const audio = new Audio();
  const ask = path => new Promise((ok, no) => {
    const cb = 'dz' + Math.random().toString(36).slice(2), s = document.createElement('script');
    const end = f => v => { clearTimeout(t); window[cb] = () => {}; s.remove(); f(v); };
    const t = setTimeout(() => end(no)({ code: 'deezer' }), 8000);
    window[cb] = end(ok); s.onerror = () => end(no)({ code: 'deezer' });
    s.src = `https://api.deezer.com/${path}${path.includes('?') ? '&' : '?'}output=jsonp&callback=${cb}`; document.head.append(s);
  });
  const preview = async song => {
    const d = typeof DEEZER !== 'undefined' && DEEZER[(song[0] + '|' + song[1]).toLowerCase()];
    const r = d ? await ask('track/' + d[0]) : ((await ask('search?limit=10&q=' + encodeURIComponent(song.join(' ').trim()))).data || []).find(e => plain(e.title).startsWith(plain(song[0])) && (!song[1] || plain(song[1]).includes(plain(e.artist.name)) || plain(e.artist.name).includes(plain(song[1]))));
    if (!/^https:\/\/[\w.-]+\.dzcdn\.net\//.test(r?.preview || '')) throw { code: 'nopreview' };
    return r.preview;
  };
  // Adresses gardées quatre minutes, et demandées d'avance : l'extrait part tout de suite.
  const kept = new Map(), keep = (key, make) => { const e = kept.get(key); if (e && Date.now() - e.at < 24e4) return e.p; const p = make(); kept.set(key, { at: Date.now(), p }); p.catch(() => kept.delete(key)); if (kept.size > 60) kept.delete(kept.keys().next().value); return p; };
  const songClip = s => keep(s.slice(0, 2).join('|'), () => preview(s)), warm = s => { if (!window.claude) songClip(s).catch(() => {}); };
  // Retrouve chez Deezer une chanson écrite à la main (mes listes).
  const find = async song => { const e = ((await ask('search?limit=10&q=' + encodeURIComponent(song.slice(0, 2).join(' ').trim()))).data || []).find(e => e.preview && plain(e.title).startsWith(plain(song[0])) && (!song[1] || plain(song[1]).includes(plain(e.artist.name)) || plain(e.artist.name).includes(plain(song[1])))); return e ? { id: e.id, md5: /^[0-9a-f]{32}$/.test(e.album?.md5_image || '') ? e.album.md5_image : '', artist: String(e.artist.name).slice(0, 200) } : null; };
  // Extrait d'un titre connu par son identifiant (blind test).
  const clip = id => keep(id, () => byId(id));
  const byId = async id => { const r = await ask('track/' + id); if (!/^https:\/\/[\w.-]+\.dzcdn\.net\//.test(r?.preview || '')) throw { code: 'nopreview' }; return r.preview; };
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  audio.onended = () => { if (state.status === 'playing') set({ key: null, status: 'idle' }); };
  const stop = async () => { const was = state.status; turn++; set({ key: null, status: 'idle' }); audio.pause(); if (was === 'playing' && window.claude) try { await call('pause_playback', {}); } catch {} };
  const toggle = async (key, song) => {
    if (state.key === key && ['playing', 'loading'].includes(state.status)) return stop();
    const me = ++turn; let url = links(song).spotify;
    set({ key, status: 'loading' });
    try {
      if (!window.claude) {
        audio.pause(); audio.src = SILENCE; audio.play().catch(() => {}); // iPhone : le son doit démarrer pendant l'appui
        const src = await songClip(song); if (me !== turn) return;
        audio.src = src;
        try { await audio.play(); } catch (e) { if (me !== turn || e?.name === 'NotAllowedError') throw e; kept.delete(song.slice(0, 2).join('|')); audio.src = await songClip(song); if (me !== turn) return; await audio.play(); } // adresse périmée : on en redemande une
        return me === turn ? set({ key, status: 'playing' }) : undefined;
      }
      const r = await call('query_catalog', { language: 'fr-FR', limit: 5, queries: [{ query: song[0].replace(/\(.*?\)/g, '').trim(), ...(song[1] ? { creator: song[1].split(/,| et | & /)[0] } : {}), entity_types: ['MUSIC'] }] });
      if (me !== turn) return;
      const e = match(r?.results?.[0]?.entities || [], song);
      if (!e) throw { code: 'missing' };
      if (/^https:\/\/open\.spotify\.com\//.test(e.url || '')) url = e.url;
      await start(e.playback.play_uri);
      if (me === turn) set({ key, status: 'playing' }); else if (state.status === 'idle') await call('pause_playback', {});
    } catch (e) {
      if (me !== turn) return;
      const why = { deezer: 'Deezer ne répond pas. Vérifie ta connexion.', nopreview: 'Pas d’extrait pour ce titre. Écoute-le sur Spotify ou YouTube.', absent: 'Le son ne peut pas partir d’ici. Écoute le titre là-bas, puis reviens choisir.', missing: 'Spotify ne propose pas ce titre à la page.', no_device: 'Ouvre Spotify et lance un titre une seconde, puis reviens.' }[e?.code] || (window.claude ? 'Spotify n’a pas lancé la lecture.' : 'L’extrait n’a pas démarré.');
      set({ key, status: 'failed', why, url });
    }
  };
  return { toggle, stop, clip, warm, find, get src() { return audio.src; }, links, match, get time() { return state.status === 'playing' ? audio.currentTime : 0; }, get progress() { return state.status === 'playing' && audio.duration > 1 ? audio.currentTime / audio.duration : 0; }, get state() { return state; }, onchange: f => { notify = f; } };
})();
