// Banc d'essai : sert le site, imite les relais et Deezer, et pilote plusieurs « téléphones » dans un Chrome sans fenêtre. Aucun paquet à installer (Node 22 ou plus récent).
const http = require('http'), crypto = require('crypto'), fs = require('fs'), os = require('os'), path = require('path'), { spawn } = require('child_process');
const root = path.join(__dirname, '..'), wait = ms => new Promise(r => setTimeout(r, ms));
const listen = server => new Promise(r => server.listen(0, '127.0.0.1', () => r(server.address().port)));

const site = () => {
  const types = { html: 'text/html', js: 'text/javascript', woff2: 'font/woff2', png: 'image/png', webmanifest: 'application/json' };
  return listen(http.createServer((q, r) => {
    const f = path.join(root, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
    fs.readFile(f, (e, d) => { if (e || !f.startsWith(root + path.sep)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': types[f.split('.').pop()] || 'application/octet-stream', 'cache-control': 'no-store' }); r.end(d); });
  }));
};

// Relais MQTT minimal : renvoie chaque message à tout le monde, avec un retard en millisecondes.
const relay = lag => {
  const all = new Set();
  const frame = b => { const n = b.length; let h; if (n < 126) h = Buffer.from([0x82, n]); else if (n < 65536) h = Buffer.from([0x82, 126, n >> 8, n & 255]); else { h = Buffer.alloc(10); h[0] = 0x82; h[1] = 127; h.writeUInt32BE(n, 6); } return Buffer.concat([h, b]); };
  return listen(http.createServer((q, r) => r.end('ok')).on('upgrade', (q, s) => {
    s.setNoDelay(true);
    s.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Protocol: mqtt\r\nSec-WebSocket-Accept: ' + crypto.createHash('sha1').update(q.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64') + '\r\n\r\n');
    let buf = Buffer.alloc(0); const me = { s, on: false }; all.add(me); s.on('error', () => {}); s.on('close', () => all.delete(me));
    s.on('data', d => {
      buf = Buffer.concat([buf, d]);
      for (;;) {
        if (buf.length < 2) return; let n = buf[1] & 127, i = 2;
        if (n === 126) { if (buf.length < 4) return; n = buf.readUInt16BE(2); i = 4; } else if (n === 127) { if (buf.length < 10) return; n = buf.readUInt32BE(6); i = 10; }
        if (buf.length < i + 4 + n) return;
        const op = buf[0] & 15, mask = buf.subarray(i, i + 4), p = Buffer.from(buf.subarray(i + 4, i + 4 + n)); for (let k = 0; k < n; k++) p[k] ^= mask[k & 3]; buf = buf.subarray(i + 4 + n);
        if (op === 8) return s.end(); if (op !== 2) continue;
        const t = p[0] >> 4;
        if (t === 1) s.write(frame(Buffer.from([0x20, 2, 0, 0]))); if (t === 12) s.write(frame(Buffer.from([0xd0, 0])));
        if (t === 8) { me.on = true; s.write(frame(Buffer.from([0x90, 3, 0, 1, 0]))); }
        if (t === 3) setTimeout(() => all.forEach(x => x.on && x.s.writable && x.s.write(frame(p))), lag);
      }
    });
  }));
};

const findChrome = () => {
  const pw = path.join(os.homedir(), '.cache/ms-playwright'), found = fs.existsSync(pw) ? fs.readdirSync(pw).filter(d => /^chromium-/.test(d)).map(d => path.join(pw, d, 'chrome-linux/chrome')) : [];
  const f = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/opt/google/chrome/chrome', ...found].find(x => x && fs.existsSync(x));
  if (!f) throw Error('Chrome introuvable. Indique son chemin : CHROME=/chemin/chrome node essais/partie.js'); return f;
};

// Trente secondes d'un rythme simple à la place des extraits : une grosse caisse deux fois par seconde et un accord, pour voir vivre l'onde.
const beat = () => { const n = 240000, b = Buffer.alloc(44 + n, 128); b.write('RIFF', 0); b.writeUInt32LE(36 + n, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(8000, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write('data', 36); b.writeUInt32LE(n, 40); for (let i = 0; i < n; i++) { const t = i / 8000, k = t % .5, w = f => Math.sin(2 * Math.PI * f * t); b[44 + i] = 128 + 60 * Math.exp(-k * 14) * w(62) + 16 * (.6 + .4 * w(.7)) * (w(220) + w(330) + w(740)) * .6 + 14 * Math.exp(-(t % .25) * 40) * w(2700); } return b; };

// direct : liaison directe entre téléphones (comme sur le même Wi-Fi) ; sinon tout passe par les relais.
const bench = async ({ direct = true, out }) => {
  fs.mkdirSync(out, { recursive: true });
  const [web, r1, r2] = await Promise.all([site(), relay(60), relay(75)]), prof = fs.mkdtempSync(path.join(os.tmpdir(), 'duel-'));
  const ch = spawn(findChrome(), ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []), 'about:blank'], { stdio: 'ignore' });
  const close = async () => { ch.kill(); await wait(400); fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5 }); };
  let port; for (let i = 0; i < 100 && !port; i++) { await wait(100); try { port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch {} }
  if (!port) { await close(); throw Error('Chrome ne démarre pas'); }
  const ws = new WebSocket((await fetch(`http://127.0.0.1:${port}/json/version`).then(r => r.json())).webSocketDebuggerUrl); await new Promise(r => { ws.onopen = r; });
  let id = 0; const pending = new Map(), errors = [], wav = beat(), png = fs.readFileSync(path.join(root, 'icone-512.png'));
  const cmd = (method, params = {}, sessionId) => new Promise((ok, no) => { const i = ++id; pending.set(i, [ok, no]); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });
  const deezer = (url, sid, requestId) => {
    const u = new URL(url), cb = u.searchParams.get('callback'), [type, body] = cb ? ['text/javascript', Buffer.from(`${cb}({"id":1,"preview":"https://essai.dzcdn.net/extrait.mp3"})`)] : u.pathname.endsWith('.mp3') ? ['audio/wav', wav] : ['image/png', png];
    cmd('Fetch.fulfillRequest', { requestId, responseCode: 200, responseHeaders: [{ name: 'Content-Type', value: type }, { name: 'Access-Control-Allow-Origin', value: '*' }], body: body.toString('base64') }, sid).catch(() => {});
  };
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p[1](Error(m.error.message)) : p[0](m.result); }
    else if (m.method === 'Fetch.requestPaused') deezer(m.params.request.url, m.sessionId, m.params.requestId);
    else if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  };
  const phone = async (name, hash = '') => {
    const { browserContextId } = await cmd('Target.createBrowserContext'), { targetId } = await cmd('Target.createTarget', { url: 'about:blank', browserContextId }), { sessionId } = await cmd('Target.attachToTarget', { targetId, flatten: true }), c = (m, p) => cmd(m, p, sessionId);
    const size = (width, height) => c('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 500 });
    await Promise.all([c('Page.enable'), c('Runtime.enable'), c('Fetch.enable', { patterns: [{ urlPattern: '*://*.deezer.com/*' }, { urlPattern: '*://*.dzcdn.net/*' }] }), size(390, 844), c('Emulation.setFocusEmulationEnabled', { enabled: true })]);
    await c('Page.addScriptToEvaluateOnNewDocument', { source: `window.ESSAI={};window.ROOM_RELAYS=['ws://127.0.0.1:${r1}','ws://127.0.0.1:${r2}'];window.ROOM_ICE=[];${direct ? '' : 'delete window.RTCPeerConnection;'}` });
    await c('Page.navigate', { url: `http://127.0.0.1:${web}/${hash}` });
    const js = async x => { const r = await c('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw Error(name + ' : ' + (r.exceptionDetails.exception?.description || x)); return r.result.value; };
    const until = async (x, t = 15000) => { const end = Date.now() + t; while (Date.now() < end) { if (await js(`!!(${x})`)) return true; await wait(40); } return false; };
    await until(`document.querySelector('#app')?.dataset.view || document.querySelector('#jname')`);
    return { name, js, until, size, has: s => js(`!!document.querySelector(${JSON.stringify(s)})`),
      click: s => js(`(()=>{const e=document.querySelector(${JSON.stringify(s)});if(!e)throw Error('absent : '+${JSON.stringify(s)});e.click()})()`),
      // Vrai appui sur le buzzer. Attend ensuite plus que la protection contre les doubles appuis (350 ms).
      buzz: async () => { const [x, y] = await js(`(()=>{const r=document.querySelector('.buzz').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`), ev = type => c('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 }); await ev('mousePressed'); await wait(60); await ev('mouseReleased'); await wait(850); },
      shot: async f => fs.writeFileSync(path.join(out, f + '.png'), Buffer.from((await c('Page.captureScreenshot', { format: 'png' })).data, 'base64')) };
  };
  return { phone, errors, close };
};
module.exports = { bench, wait };
