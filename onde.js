// L'onde sonore calée sur la vraie musique. L'extrait est téléchargé à part et mesuré une fois ; le lecteur n'est jamais touché,
// donc rien ne peut couper le son. Si la mesure échoue, l'onde décorative dessinée par le style reste en place.
const Onde = (() => {
  const RATE = 11025, SIZE = 512, STEP = 50, BARS = 22, kept = new Map();
  const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
  // Transformée de Fourier sur place.
  const fft = (re, im) => {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let len = 2; len <= n; len <<= 1) {
      const a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a), h = len >> 1;
      for (let i = 0; i < n; i += len) { let cr = 1, ci = 0; for (let k = i; k < i + h; k++) { const x = re[k + h] * cr - im[k + h] * ci, y = re[k + h] * ci + im[k + h] * cr; re[k + h] = re[k] - x; im[k + h] = im[k] - y; re[k] += x; im[k] += y; const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t; } }
    }
  };
  // Une image toutes les 50 ms : la hauteur de 22 barres, des graves aux aigus, entre 0 et 1. beat : un temps fort.
  const measure = async pcm => {
    const hop = Math.round(RATE * STEP / 1000), n = Math.max(1, Math.floor((pcm.length - SIZE) / hop)), out = new Float32Array(n * BARS), low = new Float32Array(n), top = new Float32Array(BARS).fill(1e-6);
    const edge = Array.from({ length: BARS + 1 }, (_, i) => Math.round(2 * (SIZE / 2 / 2) ** (i / BARS))), win = Float32Array.from({ length: SIZE }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / SIZE)), re = new Float32Array(SIZE), im = new Float32Array(SIZE);
    for (let f = 0; f < n; f++) {
      if (f % 60 === 59) await new Promise(r => setTimeout(r)); // par petits morceaux : l'écran ne saccade pas
      for (let i = 0; i < SIZE; i++) { re[i] = pcm[f * hop + i] * win[i]; im[i] = 0; } fft(re, im);
      for (let b = 0; b < BARS; b++) { let m = 0; const a = edge[b], z = Math.max(a + 1, edge[b + 1]); for (let k = a; k < z; k++) m = Math.max(m, Math.hypot(re[k], im[k])); m = Math.sqrt(m); out[f * BARS + b] = m; if (m > top[b]) top[b] = m; if (b < 4) low[f] += m; }
    }
    for (let i = 0; i < out.length; i++) out[i] = Math.min(1, out[i] / top[i % BARS]) ** 1.5;
    const beat = new Uint8Array(n); let was = -9;
    for (let f = 1; f < n; f++) { let avg = 0, c = 0; for (let k = Math.max(0, f - 14); k < Math.min(n, f + 14); k++) { avg += low[k]; c++; } if (low[f] > avg / c * 1.12 && low[f] > low[f - 1] && low[f] >= (low[f + 1] || 0) && f - was > 6) { beat[f] = 1; was = f; } }
    return { n, out, beat };
  };
  const load = (key, url) => {
    if (!Ctx || !url || window.claude) return Promise.resolve(null); if (kept.has(key)) return kept.get(key);
    const p = fetch(url).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => { const c = new Ctx(1, 1, RATE), q = c.decodeAudioData(b, ok, no); q?.catch?.(no); }))
      .then(b => { let x = b.getChannelData(0); if (Math.abs(b.sampleRate - RATE) > 1) { const k = b.sampleRate / RATE, y = new Float32Array(Math.floor(x.length / k)); for (let i = 0; i < y.length; i++) y[i] = x[Math.floor(i * k)]; x = y; } return measure(x); })
      .catch(() => null);
    kept.set(key, p); if (kept.size > 6) kept.delete(kept.keys().next().value); return p;
  };
  // Fait vivre les barres d'une onde tant que alive() est vrai. time() : position du lecteur, en secondes. onbeat : à chaque temps fort.
  let run = 0;
  const play = (box, data, time, alive, onbeat) => {
    const me = ++run; if (!box || !data) return; const bars = [...box.children], half = bars.length / 2; let last = -1; box.classList.add('vrai');
    const draw = () => {
      if (me !== run) return; if (!box.isConnected || !alive()) { box.classList.remove('vrai'); bars.forEach(e => { e.style.transform = ''; }); return; }
      const f = Math.min(data.n - 1, Math.max(0, Math.floor(time() * 1000 / STEP)));
      if (f !== last) { if (data.beat[f] && onbeat) onbeat(); last = f; bars.forEach((e, i) => { const b = Math.min(BARS - 1, Math.floor(Math.abs(i - half + .5) / half * BARS)); e.style.transform = `scaleY(${(.06 + .94 * data.out[f * BARS + b]).toFixed(3)})`; }); } // les graves au centre, les aigus sur les bords
      requestAnimationFrame(draw);
    };
    draw();
  };
  const stop = () => { run++; };
  // Silhouette d'un extrait en n barres, pour l'onde des duels.
  const shape = (data, n) => Array.from({ length: n }, (_, i) => { const a = Math.floor(i / n * data.n), z = Math.max(a + 1, Math.floor((i + 1) / n * data.n)); let s = 0, c = 0; for (let f = a; f < z; f++) for (let b = 0; b < BARS; b++) { s += data.out[f * BARS + b]; c++; } return s / c; });
  return { load, play, stop, shape };
})();
