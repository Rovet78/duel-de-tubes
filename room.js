// Salon à distance : messages chiffrés avec le code du salon, relayés par des serveurs MQTT publics.
// On utilise les deux relais à la fois : si l'un tombe, l'autre suffit. Aucun compte, rien n'est stocké.
// En plus, l'hôte ouvre une liaison directe (WebRTC) avec chaque invité : sur le même Wi-Fi, un buzz arrive en quelques
// millisecondes. Si elle ne s'ouvre pas, les relais font tout, comme avant.
const Room = (() => {
  const RELAYS = window.ROOM_RELAYS || ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', enc = new TextEncoder(), dec = new TextDecoder();
  const rand = n => Array.from(crypto.getRandomValues(new Uint8Array(n)));
  const newCode = () => rand(6).map(b => ABC[b % ABC.length]).join('');
  const clean = s => String(s).toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
  const uid = () => rand(8).map(b => b.toString(16).padStart(2, '0')).join('');
  let cur = null;

  const str = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const packet = (head, body) => { const len = []; let n = body.length; do { let d = n % 128; n = n >> 7; if (n) d |= 128; len.push(d); } while (n); const p = new Uint8Array(1 + len.length + body.length); p[0] = head; p.set(len, 1); p.set(body, 1 + len.length); return p; };
  // Client MQTT 3.1.1 minimal, qualité de service 0 : les pertes sont rattrapées par les rappels réguliers.
  const link = (url, topic, r, onmsg) => {
    let ws, buf = new Uint8Array(0), ready = false, ping, retry = 0, dead = false, timer;
    const open = () => {
      if (dead) return; clearTimeout(timer);
      try { ws = new WebSocket(url, 'mqtt'); } catch { return again(); }
      const me = ws; ws.binaryType = 'arraybuffer';
      const guard = setTimeout(() => ready || me.close(), 9000);
      ws.onopen = () => me.send(packet(0x10, [...str('MQTT'), 4, 2, 0, 60, ...str('ddt' + uid())]));
      ws.onmessage = e => {
        if (me !== ws) return;
        const a = new Uint8Array(e.data), b = new Uint8Array(buf.length + a.length); b.set(buf); b.set(a, buf.length); buf = b;
        for (;;) {
          let n = 0, i = 1, m = 1; if (buf.length < 2) return;
          for (;;) { if (i >= buf.length) return; const d = buf[i++]; n += (d & 127) * m; m *= 128; if (!(d & 128)) break; if (i > 4) return me.close(); }
          if (n > 300000) return me.close(); if (buf.length < i + n) return;
          const type = buf[0] >> 4, body = buf.slice(i, i + n); buf = buf.slice(i + n);
          if (type === 2) { if (body[1]) return me.close(); me.send(packet(0x82, [0, 1, ...str(topic), 0])); }
          if (type === 9) { ready = true; retry = 0; clearInterval(ping); ping = setInterval(() => me.readyState === 1 && me.send(new Uint8Array([0xc0, 0])), 25000); r.change(); }
          if (type === 3) onmsg(body.slice(2 + (body[0] << 8 | body[1])));
        }
      };
      ws.onclose = () => { clearTimeout(guard); if (me !== ws) return; ready = false; buf = new Uint8Array(0); clearInterval(ping); r.change(); again(); };
    };
    const again = () => { if (!dead) timer = setTimeout(open, Math.min(12000, 800 * 2 ** retry++)); };
    open();
    return { get ready() { return ready; }, send: d => ready && ws.readyState === 1 && ws.send(packet(0x30, d)), wake: () => { if (!ready || ws.readyState !== 1) { retry = 0; open(); } }, close: () => { dead = true; clearTimeout(timer); clearInterval(ping); setTimeout(() => ws?.close(), 200); } };
  };
  // ---- Liaison directe ----
  const ICE = window.ROOM_ICE || [{ urls: 'stun:stun.cloudflare.com:3478' }];
  const direct = (r, id, got) => {
    const p = { id, pc: new RTCPeerConnection({ iceServers: ICE }), ch: null, born: Date.now(), get open() { return p.ch?.readyState === 'open'; } };
    p.use = ch => { p.ch = ch; ch.binaryType = 'arraybuffer'; ch.onmessage = e => got(new Uint8Array(e.data)); ch.onopen = () => { r.tries.delete(id); r.change(); }; ch.onclose = () => drop(r, p); };
    p.pc.onconnectionstatechange = () => { if (['failed', 'disconnected', 'closed'].includes(p.pc.connectionState)) drop(r, p); };
    r.peers.set(id, p); return p;
  };
  const drop = (r, p) => { if (r.peers.get(p.id) === p) r.peers.delete(p.id); try { p.pc.close(); } catch {} };
  // Description complète, chemins réseau compris : un seul message par sens.
  const described = async pc => { if (pc.iceGatheringState !== 'complete') await new Promise(ok => { const t = setTimeout(ok, 1200); pc.addEventListener('icegatheringstatechange', () => { if (pc.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }); }); return pc.localDescription.sdp; };
  // L'hôte appelle chaque invité qui se signale. Quatre essais, puis on reste sur les relais.
  const call = async (r, id, got) => {
    const old = r.peers.get(id), n = r.tries.get(id) || 0; if (!window.RTCPeerConnection || old && (old.open || Date.now() - old.born < 15000) || n > 3 || r.peers.size >= 30) return;
    if (old) drop(r, old); r.tries.set(id, n + 1);
    let p; try { p = direct(r, id, got); p.key = uid(); p.use(p.pc.createDataChannel('duel', { ordered: false })); await p.pc.setLocalDescription(await p.pc.createOffer()); r.send({ t: 'rtc', to: id, key: p.key, offer: await described(p.pc) }); } catch { if (p) drop(r, p); }
  };
  const signal = async (r, m, me, got) => {
    if (m.to !== me || !window.RTCPeerConnection) return; let p = r.peers.get(m.id);
    try {
      if (m.answer) { if (r.host && p?.key === m.key && p.pc.signalingState === 'have-local-offer') await p.pc.setRemoteDescription({ type: 'answer', sdp: String(m.answer) }); return; }
      if (!m.offer || r.host) return;
      if (p) drop(r, p); p = direct(r, m.id, got); p.pc.ondatachannel = e => p.use(e.channel);
      await p.pc.setRemoteDescription({ type: 'offer', sdp: String(m.offer) }); await p.pc.setLocalDescription(await p.pc.createAnswer()); r.send({ t: 'rtc', to: m.id, key: m.key, answer: await described(p.pc) });
    } catch { if (p) drop(r, p); }
  };
  // Mesure du trajet et de l'écart d'horloge de chaque invité : l'hôte peut dire qui a appuyé le premier, pas seulement qui est arrivé le premier.
  const timed = (r, m) => { const t = performance.now(), rtt = t - m.a; if (!(rtt >= 0 && rtt < 5000) || !Number.isFinite(m.c)) return; const l = r.times.get(m.id) || []; l.push({ rtt, off: m.c - (m.a + rtt / 2), t }); if (l.length > 5) l.shift(); r.times.set(m.id, l); };
  const recent = id => (cur?.times.get(id) || []).filter(x => performance.now() - x.t < 15000);

  // Du code du salon viennent l'adresse sur les relais et la clé qui chiffre tout.
  const keys = async code => {
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('duel-de-tubes'), iterations: 100000 }, await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']), 384));
    return { key: await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']), topic: 'duel-de-tubes/' + Array.from(bits.slice(32), b => b.toString(16).padStart(2, '0')).join('') };
  };
  const seal = async (key, topic, m, me) => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify({ ...m, id: me, n: uid() })))), t = str(topic), p = new Uint8Array(t.length + 12 + c.length); p.set(t); p.set(iv, t.length); p.set(c, t.length + 12); return { p, near: p.subarray(t.length) }; };
  // Un mot glissé dans un autre salon, sans quitter le sien : le téléphone dit à une télé quelle partie afficher.
  const whisper = async (code, me, m) => {
    const { key, topic } = await keys(code), l = RELAYS.map(u => link(u, topic, { change: () => say() }, () => {})); let said = 0;
    const say = async () => { const { p } = await seal(key, topic, m, me); l.forEach(x => x.send(p)); };
    const t = setInterval(() => { say(); if (++said > 6) { clearInterval(t); l.forEach(x => x.close()); } }, 1000);
  };

  const join = async (code, me, onmsg, onchange) => {
    leave(); const r = cur = { links: [], peers: new Map(), tries: new Map(), times: new Map(), host: false, seen: new Set(), change: () => cur === r && onchange() };
    const { key, topic } = await keys(code);
    if (cur !== r) return;
    const got = async data => {
      try {
        const m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, key, data.slice(12))));
        if (cur !== r || m.id === me || r.seen.has(m.n)) return;
        r.seen.add(m.n); if (r.seen.size > 500) r.seen.delete(r.seen.values().next().value);
        if (m.t === 'rtc') return void signal(r, m, me, got);
        if (m.t === 'ping') return void (!r.host && r.send({ t: 'pong', a: m.a, c: performance.now() }, m.id));
        if (m.t === 'pong') return void (r.host && timed(r, m));
        if (m.t === 'hi' && r.host) call(r, m.id, got);
        if (m.t === 'bye') { const p = r.peers.get(m.id); if (p) drop(r, p); }
        onmsg(m);
      } catch {}
    };
    // Tout part par les deux chemins, le premier arrivé compte. only : la liaison directe avec ce téléphone suffit si elle est ouverte.
    r.send = async (m, only) => { if (m.t === 'st') r.host = true; /* seul l'hôte envoie l'état */ const { p, near } = await seal(key, topic, m, me), one = only && r.peers.get(only); r.peers.forEach(q => { if (q.open && (!only || q === one)) try { q.ch.send(near); } catch {} }); if (!one?.open) r.links.forEach(l => l.send(p)); };
    r.links = RELAYS.map(u => link(u, topic, r, got));
  };
  const leave = () => { cur?.links.forEach(l => l.close()); cur?.peers.forEach(p => { try { p.pc.close(); } catch {} }); cur = null; };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) cur?.links.forEach(l => l.wake()); });
  return { newCode, clean, uid, join, leave, whisper, send: m => cur?.send?.(m), get online() { return !!cur && (cur.links.some(l => l.ready) || [...cur.peers.values()].some(p => p.open)); },
    probe: () => cur?.host && cur.send({ t: 'ping', a: performance.now() }),
    near: id => !!cur?.peers.get(id)?.open,
    // Trajet aller d'un invité, au pire de ses dernières mesures ; 120 ms si on ne sait pas.
    lag: id => { const l = recent(id); return l.length ? Math.max(...l.map(x => x.rtt)) / 2 : 120; },
    // Heure de l'hôte pour un instant noté par l'horloge de l'invité (mesure au trajet le plus court : la plus sûre).
    when: (id, at) => { const l = recent(id), t = performance.now(); return l.length && Number.isFinite(at) ? Math.min(t, Math.max(t - 600, at - l.reduce((a, b) => (b.rtt < a.rtt ? b : a)).off)) : t - 60; } };
})();
