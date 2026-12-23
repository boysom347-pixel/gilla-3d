// Sonido hecho en vivo: motor, llantas, nitro, choques y música
'use strict';
const SND = {
  on: true, mus: true, ctx: null,
  init() {
    if (this.ctx) { this.ctx.resume(); return; } const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.ctx = new C(), g = () => c.createGain();
    this.out = g(); this.out.gain.value = this.on ? .8 : 0; const cp = c.createDynamicsCompressor(); this.out.connect(cp); cp.connect(c.destination);
    const nb = this.nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const eg = this.eg = g(); eg.gain.value = 0; const lp = this.lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 500; lp.Q.value = 2; const ws = c.createWaveShaper(), cu = new Float32Array(257); for (let i = 0; i < 257; i++) cu[i] = Math.tanh((i / 128 - 1) * 2.6); ws.curve = cu;
    this.osc = [['sawtooth', 1, .4], ['square', .5, .35], ['sawtooth', 1.507, .16], ['triangle', .25, .5]].map(([t, m, v]) => { const o = c.createOscillator(), q = g(); o.type = t; q.gain.value = v; o.connect(q); q.connect(ws); o.start(); return [o, m]; }); ws.connect(lp); lp.connect(eg); eg.connect(this.out);
    const loop = (type, f, q) => { const s = c.createBufferSource(), b = c.createBiquadFilter(), v = g(); s.buffer = nb; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; v.gain.value = 0; s.connect(b); b.connect(v); v.connect(this.out); s.start(); return v; };
    this.sk = loop('bandpass', 1250, 5); this.wind = loop('lowpass', 480, .4); this.nit = loop('bandpass', 2600, .7);
    this.mg = g(); this.mg.gain.value = this.mus ? .2 : 0; this.mg.connect(this.out); this.st = 0; this.nx = c.currentTime + .1; setInterval(() => this.music(), 90);
  },
  vol() { if (!this.ctx) return; const t = this.ctx.currentTime; this.out.gain.setTargetAtTime(this.on ? .8 : 0, t, .05); this.mg.gain.setTargetAtTime(this.mus ? .2 : 0, t, .05); },
  engine(rpm, thr, act, skid, sp, nitro, ev) { if (!this.ctx) return; const t = this.ctx.currentTime, f = ev ? 130 + rpm * 620 : 48 + rpm * 165; for (const [o, m] of this.osc) o.frequency.setTargetAtTime(f * m, t, .03); this.lp.frequency.setTargetAtTime(280 + rpm * 1500 + thr * 900, t, .05); this.eg.gain.setTargetAtTime(act ? (.085 + thr * .06) * (ev ? .3 : 1) : 0, t, .06); this.sk.gain.setTargetAtTime(act ? skid * .32 : 0, t, .05); this.wind.gain.setTargetAtTime(act ? sp * sp * .3 : 0, t, .1); this.nit.gain.setTargetAtTime(act && nitro ? .16 : 0, t, .06); },
  tone(f, d, v = .3, type = 'square', to) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + d); },
  hit(v) { this.noise(.22, 900, v * .6); this.tone(110, .2, v * .5, 'sine', 40); },
  noise(d, f, v, t0, dest) { if (!this.ctx) return; const c = this.ctx, t = t0 || c.currentTime, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.nb; b.type = f > 4000 ? 'highpass' : 'lowpass'; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); s.connect(b); b.connect(g); g.connect(dest || this.out); s.start(t, Math.random()); s.stop(t + d); },
  music() {
    const c = this.ctx; if (c.state !== 'running') return; if (this.nx < c.currentTime) this.nx = c.currentTime + .05; const S = 60 / 132 / 4, mf = n => 440 * 2 ** ((n - 69) / 12), ch = [[45, 60, 64, 69], [41, 60, 65, 69], [48, 60, 64, 67], [43, 59, 62, 67]];
    const nt = (n, t, d, v, ty, cf) => { const o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = ty; o.frequency.value = mf(n); f.type = 'lowpass'; f.frequency.setValueAtTime(cf, t); f.frequency.exponentialRampToValueAtTime(cf * .3, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(f); f.connect(g); g.connect(this.mg); o.start(t); o.stop(t + d); };
    while (this.nx < c.currentTime + .25) {
      const s = this.st++, t = this.nx, k = s % 16, bar = (s >> 4), a = ch[bar % 4], B = (bar >> 2) % 4; this.nx += S;
      if (k % 4 === 0) { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + .13); g.gain.setValueAtTime(.95, t); g.gain.exponentialRampToValueAtTime(.001, t + .24); o.connect(g); g.connect(this.mg); o.start(t); o.stop(t + .25); }
      if (k === 4 || k === 12) this.noise(.17, 2600, .5, t, this.mg); if (k % 2 === 0) this.noise(.04, 8000, k % 4 === 2 ? .3 : .14, t, this.mg);
      if (k % 4 !== 0) nt(a[0] - 12 + (k % 8 === 7 ? 12 : 0), t, .15, .5, 'sawtooth', 700);
      if (B > 0) nt(a[1 + (s * 2 + (s >> 2)) % 3] + (k % 8 > 4 ? 12 : 0), t, .2, .17, 'square', 2400);
      if (B > 1 && [0, 3, 6, 10, 12].includes(k)) nt([76, 74, 72, 69, 72][[0, 3, 6, 10, 12].indexOf(k)] + [0, 0, 3, -2][bar % 4], t, .32, .24, 'sawtooth', 3200);
      if (k === 0) for (const n of a.slice(1)) nt(n, t, 1.6, .09, 'sawtooth', 1300);
    }
  }
};
