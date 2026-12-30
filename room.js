// Salon à distance : messages chiffrés avec le code du salon, relayés par des serveurs MQTT publics.
// On utilise les deux relais à la fois : si l'un tombe, l'autre suffit. Aucun compte, rien n'est stocké.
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
  const join = async (code, me, onmsg, onchange) => {
    leave(); const r = cur = { links: [], seen: new Set(), change: () => cur === r && onchange() };
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('duel-de-tubes'), iterations: 100000 }, await crypto.subtle.importKey('raw', enc.encode(code), 'PBKDF2', false, ['deriveBits']), 384));
    const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    if (cur !== r) return;
    const topic = 'duel-de-tubes/' + Array.from(bits.slice(32), b => b.toString(16).padStart(2, '0')).join('');
    const got = async data => {
      try {
        const m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12) }, key, data.slice(12))));
        if (cur !== r || m.id === me || r.seen.has(m.n)) return;
        r.seen.add(m.n); if (r.seen.size > 500) r.seen.delete(r.seen.values().next().value);
        onmsg(m);
      } catch {}
    };
    r.send = async m => { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify({ ...m, id: me, n: uid() })))); const t = str(topic), p = new Uint8Array(t.length + 12 + c.length); p.set(t); p.set(iv, t.length); p.set(c, t.length + 12); r.links.forEach(l => l.send(p)); };
    r.links = RELAYS.map(u => link(u, topic, r, got));
  };
  const leave = () => { cur?.links.forEach(l => l.close()); cur = null; };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) cur?.links.forEach(l => l.wake()); });
  return { newCode, clean, uid, join, leave, send: m => cur?.send?.(m), get online() { return !!cur?.links.some(l => l.ready); } };
})();
