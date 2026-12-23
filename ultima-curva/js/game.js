// Juego: física, rivales, cámara, carrera, menú y dibujo de cada cuadro
'use strict';
const $ = i => document.getElementById(i), KEY = 'ultima-curva-v1';
const S = { mode: 'menu', car: 0, paint: 0, acc: 1, liv: 1, num: 7, track: 0, diff: 1, auto: true, best: {}, cam: 0, snd: true, mus: true, land: false };
try { const o = JSON.parse(localStorage.getItem(KEY) || '{}'); for (const k in S) if (k !== 'mode' && typeof o[k] === typeof S[k]) S[k] = o[k]; } catch (e) { }
S.car = clamp(S.car | 0, 0, CARS.length - 1); S.track = clamp(S.track | 0, 0, 2); S.paint = clamp(S.paint | 0, 0, 9); S.acc = clamp(S.acc | 0, 0, 9); S.liv = clamp(S.liv | 0, 0, 4); S.diff = clamp(S.diff | 0, 0, 2);
const save = () => { try { const { mode, ...o } = S; localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { } };
const RIV = [['Tía Turbo', 9, 1, 2, 22], ['Don Pistón', 5, 3, 1, 99], ['La Güera', 3, 5, 4, 41], ['Chispas', 4, 1, 2, 13], ['El Chato', 2, 3, 3, 68]], DIF = [['Tranqui', .84], ['Pro', .94], ['Leyenda', 1.03]];
let cars = [], me = null, time = 0, clock = 0, count = 0, cup = null, finishN = 0, shake = 0, fade = 0, blurA = 0, camP = null, camT = [0, 0, 0], fov = 1.05, orbit = .7, dragO = 0, msgT = 0, ghostT = 0, touch = matchMedia('(pointer:coarse)').matches;
const inp = { l: 0, r: 0, g: 0, b: 0, d: 0, n: 0 };
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).padStart(5, '0')}`;

function mkCar(type, o, human, name) { return { i: type, c: CARS[type], o, human, name, tex: null, x: 0, y: 0, z: 0, th: 0, vx: 0, vz: 0, idx: 0, fr: 0, lat: 0, prog: 0, st: 0, spin: 0, nit: human ? .35 : .5, nOn: 0, dr: 0, roll: 0, pit: 0, slip: 0, thr: 0, brk: 0, stuck: 0, laps: [], lapT: 0, done: 0, off: 0, draft: 0, skL: null, ry: 0, gear: 1, rpm: 0, w: Math.random() * 9 }; }
function place(c, prog, lat) { const N = W3.N, i = W3.w(Math.round(prog)), p = W3.P[i]; c.idx = i; c.fr = 0; c.prog = Math.round(prog); c.lat = lat; c.x = p.x + p.lx * lat; c.z = p.z + p.lz * lat; c.y = W3.ry(i, lat); c.th = p.th; c.vx = c.vz = 0; c.st = c.slip = c.stuck = 0; c.skL = null; }
function dressMe() { const t = me && me.tex; if (me) me.tex = null; me = mkCar(S.car, { a: PAINTS[S.paint], b: PAINTS[S.acc], l: S.liv, n: S.num }, true, 'Tú'); me.tex = paintCar(me.c, me.o, t); cars = [me].concat(cars.filter(c => !c.human)); }

function step(c, dt, u) { // un coche
  const sp = c.c, sx = Math.sin(c.th), cx = Math.cos(c.th); let vf = c.vx * sx + c.vz * cx, vl = c.vx * cx - c.vz * sx; const v0 = Math.hypot(c.vx, c.vz), P = W3.P[c.idx];
  const off = Math.abs(c.lat) > HW + 1.4; c.off = off; c.nOn = u.n && c.nit > 0 && u.g > .1 ? 1 : 0; if (c.nOn) c.nit = Math.max(0, c.nit - dt * .36);
  const top = sp.top * (c.boost || 1) * (c.nOn ? 1.2 : 1) * (1 + c.draft * .05 * (sp.draft || 1)) * (off ? .52 : 1), acc = sp.acc * (c.nOn ? 1.75 : 1);
  c.thr = u.g; c.brk = u.b;
  if (u.g > 0 && vf < top) vf += acc * u.g * (1 - (Math.max(vf, 0) / top) ** 2) * dt; if (vf > top) vf -= (vf - top) * (off ? 2.6 : 1.1) * dt;
  if (u.b > 0) { if (vf > .5) vf = Math.max(0, vf - 40 * u.b * dt); else vf = Math.max(-11, vf - 11 * dt); } if (!u.g && !u.b) vf -= vf * .28 * dt; vf -= P.gr * 6 * dt;
  c.st += clamp(u.s - c.st, -dt * (Math.abs(u.s) < Math.abs(c.st) ? 7.5 : 4.6), dt * (Math.abs(u.s) < Math.abs(c.st) ? 7.5 : 4.6));
  const av = Math.abs(vf); if (u.d && av > 14 && Math.abs(c.st) > .25) c.dr = Math.min(1, c.dr + dt * 6); else c.dr = Math.max(0, c.dr - dt * (u.d ? 1.5 : 3));
  const yaw = c.st * Math.min(av / 8, 1) * 1.62 * sp.hand / (1 + av / 40) * (1 + c.dr * .55) * (vf < 0 ? -1 : 1); c.th += yaw * dt; c.yaw = yaw;
  const s2 = Math.sin(c.th), c2 = Math.cos(c.th); // la velocidad queda en el mundo; al girar aparece derrape
  let wx = sx * vf + cx * vl, wz = cx * vf - sx * vl; vf = wx * s2 + wz * c2; vl = wx * c2 - wz * s2; const m0 = Math.hypot(vf, vl), grip = lerp(8.5 * sp.hand, 1.9 / sp.drift, c.dr) * (off ? .55 : 1); vl *= Math.exp(-grip * dt); const m1 = Math.hypot(vf, vl) || 1, keep = lerp(.8, .93, c.dr), m = lerp(m1, m0, keep) / m1; vf *= m; vl *= m;
  c.slip = vl; if (c.dr > .4 && Math.abs(vl) > 3) { c.nit = Math.min(1, c.nit + Math.abs(vl) * dt * .022 * sp.drift); }
  c.vx = s2 * vf + c2 * vl; c.vz = c2 * vf - s2 * vl; c.x += c.vx * dt; c.z += c.vz * dt; c.vf = vf; locate(c);
  const lim = WALL - 1.15; if (Math.abs(c.lat) > lim) { const q = W3.P[c.idx], s = Math.sign(c.lat), ex = c.lat - s * lim; c.x -= q.lx * ex; c.z -= q.lz * ex; c.lat = s * lim; const vn = c.vx * q.lx + c.vz * q.lz; if (vn * s > 0) { c.vx -= q.lx * vn * 1.25; c.vz -= q.lz * vn * 1.25; const k = Math.min(1, Math.abs(vn) / 18), f = 1 - k * .35 - dt * .5; c.vx *= f; c.vz *= f; if (Math.abs(vn) > 2.5) { sparks(c, q, s, k); if (c === me) { shake = Math.max(shake, k); SND.hit(k); if (k > .5 && navigator.vibrate) try { navigator.vibrate(40); } catch (e) { } } } } let d = wrapA(q.th - c.th); if (Math.abs(d) < 1.9) c.th += clamp(d, -1, 1) * dt * 2.6; }
  pose(c, dt, vf, yaw, off, v0); c.draft = Math.max(0, c.draft - dt * 1.5);
}
function pose(c, dt, vf, yaw, off, v0) { // postura, ruedas, marcha y efectos
  const sp = c.c, P = W3.P[c.idx];
  c.ty = W3.ry(c.idx, c.lat) + (W3.P[W3.w(c.idx + 1)].y - W3.P[c.idx].y) * c.fr; c.y = c.ty; const dirF = Math.cos(wrapA(c.th - P.th)), dirS = Math.sin(wrapA(c.th - P.th));
  const gp = -Math.atan(P.gr * dirF + P.bank * dirS * -1), gr = Math.atan(-P.bank * dirF - P.gr * dirS) * -1; const aF = (vf - (c.pv || 0)) / dt; c.pv = vf; c.dyP = lerp(c.dyP || 0, clamp(-aF * .0013, -.035, .035), .1); c.dyR = lerp(c.dyR || 0, clamp(yaw * vf * .0024, -.075, .075), .12); c.pit = gp; c.roll = gr;
  c.spin += vf / sp.wr[0] * dt; c.ry = Math.abs(off ? Math.sin(c.x * 3 + c.z * 2) * .035 * Math.min(1, v0 / 20) : 0);
  const gN = sp.ev ? 1 : 6, g = clamp(Math.floor(Math.max(0, vf) / (sp.top * 1.02) * gN) + 1, 1, gN); if (g !== c.gear) { c.gear = g; } const lo = (g - 1) / gN * sp.top * 1.02 * .72, hi = g / gN * sp.top * 1.02; c.rpm = lerp(c.rpm, clamp((vf - lo) / (hi - lo), .08, 1.08), .2);
  c.vf = vf; fx(c, dt, off);
}
const wrapA = a => Math.atan2(Math.sin(a), Math.cos(a));
function locate(c) { const { P, N, w, ds } = W3; let b = c.idx, d = 1e9; for (let q = -7; q <= 7; q++) { const i = w(c.idx + q), p = P[i], e = (p.x - c.x) ** 2 + (p.z - c.z) ** 2; if (e < d) { d = e; b = i; } } const os = c.idx + c.fr, p = P[b], dx = c.x - p.x, dz = c.z - p.z; let i = b, f = (dx * Math.sin(p.th) + dz * Math.cos(p.th)) / ds; if (f < 0) { i = w(b - 1); f = clamp(f + 1, 0, 1); } f = clamp(f, 0, 1); let D = i + f - os; if (D > N / 2) D -= N; if (D < -N / 2) D += N; c.prog += D; c.idx = i; c.fr = f; c.lat = dx * p.lx + dz * p.lz; }
function brain(c, dt) { // rival
  const { P, w, ds } = W3, v = Math.hypot(c.vx, c.vz), sk = DIF[S.diff][1] * c.skill, la = Math.round((9 + v * .42) / ds), q = P[w(c.idx + la)]; let tl = q.line * .85 + c.bias;
  for (const o of cars) if (o !== c) { const d = (o.prog - c.prog) * ds; if (d > 0 && d < 15 + v * .25 && Math.abs(o.lat - c.lat) < 2.6 && v > Math.hypot(o.vx, o.vz) - 3) { c.dodge = o.lat > 0 ? -1 : 1; c.dgT = .8; } } if (c.dgT > 0) { c.dgT -= dt; tl = clamp(c.lat + c.dodge * 3.4, -HW + 1.6, HW - 1.6); }
  tl = clamp(tl, -HW + 1.7, HW - 1.7); const tx = q.x + q.lx * tl, tz = q.z + q.lz * tl, e = wrapA(Math.atan2(tx - c.x, tz - c.z) - c.th); let vt = 999; for (let i = 0; i < 46; i += 2) { const k = Math.abs(P[w(c.idx + i)].k) + 1e-5, m = 20 * (-1 + Math.sqrt(1 + 4 * 1.62 * c.c.hand * .8 / (40 * k))) * 1.0, d = i * ds; vt = Math.min(vt, Math.sqrt((m * sk) ** 2 + 2 * 26 * d)); }
  const gap = me && !me.done ? (me.prog - c.prog) * ds : 0; c.boost = (S.diff === 0 ? .9 : S.diff === 1 ? .955 : 1) * c.skill * (1 + clamp(gap / 260, -.15, .05)); c.nit = Math.min(1, c.nit + dt * .03); if (c.nit > .7 && Math.abs(P[w(c.idx + 12)].k) < .003) c.useN = 1; if (c.nit < .15 || Math.abs(P[w(c.idx + 14)].k) > .006) c.useN = 0;
  return { s: clamp(e * 2.7, -1, 1), g: v < vt ? 1 : 0, b: v > vt + 2.5 ? Math.min(1, (v - vt) / 9) : 0, d: 0, n: c.useN };
}
function collide() { for (let a = 0; a < cars.length; a++) for (let b = a + 1; b < cars.length; b++) { const A = cars[a], B = cars[b]; if (A.remote && B.remote) continue; if (Math.abs(A.x - B.x) + Math.abs(A.z - B.z) > 9) continue; for (const p of [1.25, -1.25]) for (const q of [1.25, -1.25]) { const ax = A.x + Math.sin(A.th) * p, az = A.z + Math.cos(A.th) * p, bx = B.x + Math.sin(B.th) * q, bz = B.z + Math.cos(B.th) * q; let nx = bx - ax, nz = bz - az, d = Math.hypot(nx, nz) || .01; if (d > 1.98) continue; nx /= d; nz /= d; const mA = A.c.mass || 1, mB = B.c.mass || 1, q0 = 2 * mB / (mA + mB), qa = A.remote ? 0 : B.remote ? q0 * 1.25 : q0, qb = B.remote ? 0 : A.remote ? (2 - q0) * 1.25 : 2 - q0, o = (1.98 - d) / 2; A.x -= nx * o * qa; A.z -= nz * o * qa; B.x += nx * o * qb; B.z += nz * o * qb; const rv = (B.vx - A.vx) * nx + (B.vz - A.vz) * nz; if (rv < 0) { const j = -rv * .62; A.vx -= nx * j * qa; A.vz -= nz * j * qa; B.vx += nx * j * qb; B.vz += nz * j * qb; if (-rv > 2) { const k = Math.min(1, -rv / 14); for (let i = 0; i < 8; i++) puff((ax + bx) / 2, A.y + .5, (az + bz) / 2, rand(4) + A.vx, 2 + Math.random() * 4, rand(4) + A.vz, .4, .06, 0, [1, .75, .3], 1, 0); if (A === me || B === me) { shake = Math.max(shake, k * .8); SND.hit(k); } } } } } }

// ---- Partículas y huellas
const PT = [], rand = s => (Math.random() - .5) * 2 * s; function puff(x, y, z, vx, vy, vz, life, size, grow, col, a, k) { if (PT.length > 620) PT.shift(); PT.push({ x, y, z, vx, vy, vz, t: 0, life, size, grow, col, a, k }); }
function sparks(c, q, s, k) { for (let i = 0; i < 6 + k * 16; i++) puff(c.x + q.lx * s * 1 + rand(.4), c.y + .5 + rand(.3), c.z + q.lz * s + rand(.4), c.vx * .6 - q.lx * s * Math.random() * 5 + rand(2), 1.5 + Math.random() * 4, c.vz * .6 - q.lz * s * Math.random() * 5 + rand(2), .3 + Math.random() * .4, .05, 0, [1, .72, .28], 1, 0); }
const SK = 700, skid = new Float32Array(SK * 6 * 7); let skN = 0, skF = 0;
function fx(c, dt, off) {
  const near = c === me || (me && Math.hypot(c.x - me.x, c.z - me.z) < 70); if (!near) { c.skL = null; return; } const s = Math.sin(c.th), k = Math.cos(c.th), W = (x, y, z) => [c.x + k * x + s * z, c.y + y, c.z - s * x + k * z], v = Math.hypot(c.vx, c.vz), sl = Math.abs(c.slip) > 3.6 || (c.brk > .8 && v > 22) || (c === me && c.thr && v < 9 && S.mode === 'race' && v > .5), cw = c.c;
  if (sl && !off) { const L = W(cw.wx[1], .02, cw.wz[1]), R = W(-cw.wx[1], .02, cw.wz[1]); if (c.skL && Math.hypot(L[0] - c.skL[0][0], L[2] - c.skL[0][2]) > .35) { const w = cw.ww[1] / 2, a = .42 * Math.min(1, Math.abs(c.slip) / 7 + .4); for (const [A, B] of [[c.skL[0], L], [c.skL[1], R]]) { const o = skF * 42, q = (p, e) => [p[0] + k * e, p[1], p[2] - s * e]; [q(A, w), q(A, -w), q(B, -w), q(A, w), q(B, -w), q(B, w)].forEach((p, i) => skid.set([p[0], p[1], p[2], .012 * a, .012 * a, .014 * a, a], o + i * 7)); skF = (skF + 1) % SK; skN = Math.min(SK, skN + 1); } c.skL = [L, R]; } else if (!c.skL) c.skL = [L, R]; if (Math.random() < dt * 48) for (const p of [L, R]) puff(p[0], p[1] + .2, p[2], c.vx * .25 + rand(1), .8 + Math.random(), c.vz * .25 + rand(1), .9 + Math.random() * .5, .45, 2.6, W3.ti === 2 ? [.35, .37, .46] : [.8, .77, .74], .24, 1); } else c.skL = null;
  if (off && v > 8 && Math.random() < dt * 40) { const p = W(rand(.9), .1, cw.wz[1]); puff(...p, c.vx * .3 + rand(1.5), 1 + Math.random() * 1.6, c.vz * .3 + rand(1.5), 1.1, .5, 3, W3.ti === 1 ? [.72, .43, .25] : W3.ti === 0 ? [.62, .54, .38] : [.32, .33, .38], .34, 1); }
  if (W3.ti === 2 && v > 25 && Math.random() < dt * 22) { const p = W(rand(.8), .15, cw.wz[1] - .4); puff(...p, c.vx * .55, 1.2, c.vz * .55, .5, .35, 2.2, [.45, .5, .62], .12, 1); }
  if (c.nOn) for (const e of cw.ev ? [[-.4, .4, -2.3], [.4, .4, -2.3]] : cw.ex.length ? cw.ex : [[0, .35, -2.5]]) { for (let i = 0; i < 2; i++) { const p = W(e[0], e[1], e[2] - .1 - i * .22); puff(...p, c.vx - s * 9 + rand(.4), rand(.3), c.vz - k * 9 + rand(.4), .11, .2 - i * .03, -.6, i ? [.3, .55, 1.0] : [.75, .85, 1.0], .95, 0); } if (Math.random() < .4) { const p = W(e[0], e[1], e[2] - .5); puff(...p, c.vx - s * 12, 0, c.vz - k * 12, .16, .2, .6, cw.ev ? [.1, .9, 1] : [1, .45, .12], .7, 0); } }
}

// ---- Carrera
function setTrack(i) { S.track = i; setupWorld(i); skN = skF = 0; PT.length = 0; }
const resetCar = c => { c.nit = c.human ? .35 : .5; c.laps = []; c.lapT = 0; c.done = 0; c.boost = 1; c.draft = 0; };
function raceReset() { time = 0; finishN = 0; count = 4.2; lastCount = 9; camP = null; ghostT = 0; show('hud'); $('end').hidden = $('pause').hidden = $('lights').hidden = true; fade = 0; drawMapBase(); msg(''); }
function startRace() {
  SND.init(); save(); setTrack(S.track); const pal = cars.filter(c => !c.human).map(c => c.tex); let k = 0; cars = [me];
  const pick = CARS.map((_, i) => i).filter(i => i !== S.car).sort(() => Math.random() - .5); RIV.forEach((r, i) => { const c = mkCar(pick[i], { a: PAINTS[r[1]], b: PAINTS[r[2]], l: r[3], n: r[4] }, false, r[0]); c.tex = paintCar(c.c, c.o, pal[k++], .5); c.skill = 1.0 - i * .016; c.bias = (i % 3 - 1) * 1.6; cars.push(c); });
  cars.forEach((c, i) => { const g = i === 0 ? 5 : i - 1; place(c, -(9 + g * 8) / W3.ds - .5, g & 1 ? -3.4 : 3.4); resetCar(c); });
  raceReset(); S.mode = 'count';
}
let lastCount = 9;
function order() { return cars.slice().sort((a, b) => (a.done && b.done) ? a.done - b.done : a.done ? -1 : b.done ? 1 : b.prog - a.prog); }
function msg(t, d = 1.6) { $('msg').textContent = t; $('msg').classList.toggle('on', !!t); msgT = d; }
function tick(dt) {
  for (const c of cars) { c.wup = lerp(c.wup || 0, c.brk > .1 && S.mode !== 'menu' ? 1 : S.mode === 'menu' ? .5 : 0, Math.min(1, dt * 7)); if (S.mode === 'menu') c.doorT = Math.min(1, (c.doorT === undefined ? -.5 : c.doorT) + dt * .8); }
  clock += dt; if (S.mode === 'count') { count -= dt; const n = Math.ceil(count - .6); if (n !== lastCount) { lastCount = n; [...$('lights').children].forEach((e, i) => e.className = count <= .6 ? 'go' : i < 4 - n ? 'red' : ''); if (n > 0 && n < 4) SND.tone(440, .16, .25); if (n <= 0) { SND.tone(880, .5, .3); msg('¡Arranca!', 1); S.mode = 'race'; NET.t0 = performance.now(); setTimeout(() => $('lights').hidden = true, 900); if (inp.g) { me.nit = Math.min(1, me.nit + .12); } } } $('lights').hidden = false; }
  const run = S.mode === 'race' || S.mode === 'end'; if (!run) { cars.forEach(c => { c.rpm = S.mode !== 'menu' ? lerp(c.rpm, inp.g || S.auto && touch ? .55 + Math.sin(clock * 18) * .12 : .12, .1) : .1; }); parts(dt); return; }
  if (S.mode === 'race' && !NET.racing) time += dt;
  for (const c of cars) {
    if (c.remote) { stepRemote(c, dt); continue; } let u; if (c.human && !c.done) { const auto = S.auto && touch; u = { s: inp.l - inp.r, b: inp.b, g: inp.b ? 0 : auto ? 1 : inp.g, d: inp.d, n: inp.n }; } else { u = brain(c, dt); if (c.done) { u.n = 0; c.boost = .7; } }
    step(c, dt, u); const v = Math.hypot(c.vx, c.vz); if (v < 3 && u.g) c.stuck += dt; else c.stuck = 0; if (c.stuck > 2.4 || (c === me && inp.reset)) { inp.reset = 0; place(c, c.prog, clamp(c.lat, -3, 3)); }
    const lap = Math.floor(c.prog / W3.N); if (lap > c.laps.length && !c.done) { const t = time - c.lapT; c.lapT = time; c.laps.push(t); if (c === me) { const bk = S.track + '', b = S.best[bk]; if (!b || t < b) { S.best[bk] = +t.toFixed(3); save(); if (lap < W3.def.laps) msg('¡Mejor vuelta! ' + fmt(t), 2); } else if (lap < W3.def.laps) msg((lap === W3.def.laps - 1 ? '¡Última vuelta! ' : 'Vuelta ') + fmt(t), 2); SND.tone(660, .12, .2); } if (c.laps.length >= W3.def.laps) { c.done = time; finishN++; if (c === me) finish(); } }
  }
  for (const c of cars) for (const o of cars) if (c !== o) { const d = (o.prog - c.prog) * W3.ds; if (d > 3 && d < 20 && Math.abs(o.lat - c.lat) < 1.5 && Math.hypot(c.vx, c.vz) > 35) { c.draft = Math.min(1, c.draft + dt * 3.2); c.nit = Math.min(1, c.nit + dt * .05); } }
  collide(); parts(dt); if (me && S.mode === 'race') { if (Math.cos(me.th - W3.P[me.idx].th) < -.3 && Math.hypot(me.vx, me.vz) > 4) msg('Vas al revés', .4); }
}
function parts(dt) { for (let i = PT.length - 1; i >= 0; i--) { const p = PT[i]; p.t += dt; if (p.t > p.life) { PT.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.k === 0 && p.grow === 0) p.vy -= 12 * dt; p.size = Math.max(.02, p.size + p.grow * dt); if (p.k) { p.vx *= 1 - dt * 1.8; p.vz *= 1 - dt * 1.8; } } if (msgT > 0) { msgT -= dt; if (msgT <= 0) $('msg').classList.remove('on'); } }
function finish() {
  S.mode = 'end'; const o = order(), pos = o.indexOf(me) + 1; SND.tone(523, .2, .3); setTimeout(() => SND.tone(659, .2, .3), 160); setTimeout(() => SND.tone(784, .5, .3), 320); for (let i = 0; i < 90; i++) puff(me.x + rand(8), me.y + 5 + Math.random() * 6, me.z + rand(8), me.vx * .8 + rand(3), 1 + Math.random() * 3, me.vz * .8 + rand(3), 2.6, .13, .001, hex(PAINTS[i % 10]), 1, 1);
  if (cup) { o.forEach((c, i) => cup.pts[c.name] = (cup.pts[c.name] || 0) + [10, 7, 5, 3, 2, 1][i]); }
  setTimeout(() => { if (S.mode !== 'end') return; $('hud').classList.add('dim'); $('endT').textContent = pos === 1 ? '¡Ganaste!' : pos <= 3 ? `¡Podio! ${pos}.º lugar` : `${pos}.º lugar`; const last = cup && cup.i >= 2;
    endRows(); $('again').textContent = NET.racing ? 'Volver a la sala' : cup ? (last ? 'Correr otra copa' : 'Siguiente pista') : 'Otra vez'; $('toM2').textContent = NET.racing ? 'Salir de la sala' : 'Cambiar coche o pista'; $('end').hidden = false; }, 1900);
}
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
function endRows() {
  const o = order(), last = cup && cup.i >= 2; $('endS').textContent = `${W3.def.name} · tiempo ${fmt(me.done)} · mejor vuelta ${fmt(Math.min(...me.laps))}`; const rows = cup ? Object.entries(cup.pts).sort((a, b) => b[1] - a[1]).map(([n, p]) => [n, p + ' pts', n === 'Tú']) : o.map(c => [c.name, c.done ? fmt(c.done) : NET.racing ? 'corriendo' : '+' + ((me.prog - c.prog) * W3.ds / 62).toFixed(1) + ' s', c === me]);
  $('endL').innerHTML = rows.map(([n, t, m], i) => `<li class="${m ? 'me' : ''}"><b>${i + 1}</b><span>${esc(n)}</span><i>${t}</i></li>`).join(''); if (last) $('endT').textContent = rows[0][2] ? '¡Campeón de la copa!' : 'Fin de la copa';
}

// ---- Cámara
function camera(dt) {
  const A = $('app').clientWidth / $('app').clientHeight, port = A < .9; let e, t, up = [0, 1, 0], f = port ? 2 * Math.atan(Math.tan(.47) / A) : 1.02, ox = 0, oy = 0; f = Math.min(f, 1.72);
  if (S.mode === 'menu') { orbit += dt * .22 * (dragO ? 0 : 1); const a = me.th + orbit, d = port ? 7.7 : 6.1; e = [me.x + Math.sin(a) * d, me.y + 1.5 + Math.sin(orbit * .5) * .35, me.z + Math.cos(a) * d]; t = [me.x, me.y + .55, me.z]; if (port) { oy = .34; f = 1.12; } else { ox = Math.min(.42, 400 / $('app').clientWidth); f = .78; } camP = e; }
  else {
    const v = Math.hypot(me.vx, me.vz), k = Math.min(1, v / 80); if (S.mode === 'count' && count > 1.6) { const q = smooth(4.2, 1.6, count), a = me.th + lerp(2.6, 0, q) + Math.PI, d = lerp(5, 6.3, q); e = [me.x + Math.sin(a) * d, me.y + lerp(.9, 2.15, q), me.z + Math.cos(a) * d]; t = [me.x + Math.sin(me.th) * 5 * q, me.y + lerp(.6, 1.0, q), me.z + Math.cos(me.th) * 5 * q]; camP = null; }
    else if (S.mode === 'end') { orbit += dt * .5; const a = me.th + orbit; e = [me.x + Math.sin(a) * 7, me.y + 2, me.z + Math.cos(a) * 7]; t = [me.x, me.y + .7, me.z]; }
    else {
      const vd = v > 5 ? me.th - clamp(Math.atan2(me.slip, Math.max(5, me.vf)), -.7, .7) * -.55 : me.th; ghostT = camP ? ghostT + wrapA(vd - ghostT) * Math.min(1, dt * 6.5) : me.th; const s = Math.sin(ghostT), c = Math.cos(ghostT), back = inp.look ? -1 : 1;
      if (S.cam === 1) { const m = Math.sin(me.th), n = Math.cos(me.th); e = [me.x + m * .2, me.y + me.c.hgt + .12, me.z + n * .2]; t = [e[0] + m * 10 * back, e[1] - .75 - me.pit * 10, e[2] + n * 10 * back]; up = V.norm([Math.cos(me.th) * me.dyR * .6, 1, -Math.sin(me.th) * me.dyR * .6]); }
      else { const d = (S.cam === 2 ? 9.6 : 6.1) + k * .9 + me.nOn * .5, h = (S.cam === 2 ? 3.9 : 2.05) + (port ? .35 : 0); me.cd = lerp(me.cd || d, d, .06); const bx = me.x - s * me.cd * back, bz = me.z - c * me.cd * back; const py = me.pit * -5; camY = camP ? lerp(camY, me.y + h - py * -.6, Math.min(1, dt * 12)) : me.y + h; e = [bx, Math.max(camY, me.y + 1.1), bz]; t = [me.x + s * 7 * back, me.y + .85 - me.pit * 7, me.z + c * 7 * back]; }
      camP = e; f += k * .16 + me.nOn * .1;
    }
    if (port) oy = .1; if (shake > 0) { shake = Math.max(0, shake - dt * 2.4); const q = shake * .16; e = [e[0] + rand(q), e[1] + rand(q), e[2] + rand(q)]; } if (me.nOn || (me.off && v > 10)) e[1] += rand(.012 + (me.off ? .02 : 0));
  }
  fov = lerp(fov, f, Math.min(1, dt * 5 + (S.mode === 'menu' ? 1 : 0))); return { e, t, up, ox, oy };
}
let camY = 0;

// ---- Dibujo
const pdata = new Float32Array(700 * 9), fdata = new Float32Array((SK * 6 + 600) * 7);
function drawCar(c, prog, shadowPass) {
  const m = carModel(c.i), sp = c.c, B = M.chain(M.T(c.x, c.y + c.ry, c.z), M.RY(c.th), M.RX(c.pit), M.RZ(c.roll)), body = M.chain(B, M.T(0, .3, 0), M.RX(c.dyP || 0), M.RZ(c.dyR || 0), M.T(0, -.3, 0));
  G.set(prog, { uM: body }); if (!shadowPass) { G.set(prog, { uArch: [sp.wz[0], sp.wz[1], sp.cy, sp.ar || .001], uArchX: .62, uBrake: c.brk > .1 && S.mode !== 'menu' ? 1 : 0, uLamp: W3.ti === 2 ? 1 : .15 }); G.bind(c.tex[0], c.tex[1]); } const op = !shadowPass && sp.door && S.mode === 'menu' ? smooth(0, 1, c.doorT || 0) : 0;
  if (op > .001) { const D = sp.door, pv = [0, .42, D[1] - .08]; G.set(prog, { uDoor: [...D, 1] }); G.draw(m.body); for (const s of [1, -1]) { G.set(prog, { uDoor: [...D, 2], uDS: s, uM: M.chain(body, M.T(s * .1 * op, pv[1], pv[2]), M.RZ(-s * .16 * op), M.RX(op * 1.02), M.T(0, -pv[1], -pv[2])) }); G.draw(m.body); } G.set(prog, { uDoor: [0, 0, 0, 0], uM: body }); G.bind(G.white); G.draw(m.inn); } else G.draw(m.body);
  if (m.act) { if (!shadowPass) G.bind(G.white); const u = c.wup || 0; G.set(prog, { uM: M.chain(body, M.T(0, .05 + u * .3, 0), M.T(0, .97, -2.0), M.RX(-u * .55), M.T(0, -.97, 2.0)) }); G.draw(m.act); }
  if (!shadowPass) G.bind(G.white); for (let k = 0; k < 4; k++) { const r = k >> 1, s = k & 1 ? -1 : 1, W = M.chain(B, M.T(s * sp.wx[r], sp.wr[r], sp.wz[r]), M.RY((s < 0 ? Math.PI : 0) + (r ? 0 : c.st * .42))); G.set(prog, { uM: M.mul(W, M.RX(c.spin * s)) }); G.draw(r ? m.wr : m.wf); if (!shadowPass && !sp.open) { G.set(prog, { uM: W }); G.draw(m.cal); } }
}
function render(dt) {
  const gl = G.gl; G.size(); const cam = camera(dt), A = G.w / G.h, view = M.look(cam.e, cam.t, cam.up), vp = M.mul(M.persp(fov, A, .12, 3200, cam.ox, cam.oy), view), X = [view[0], view[4], view[8]], Y = [view[1], view[5], view[9]], Z = [view[2], view[6], view[10]], E = W3.def.env, bobY = o => o.bob;
  // sombras
  const fw = [-Z[0], 0, -Z[2]], fl = Math.hypot(fw[0], fw[2]) || 1, R = S.mode === 'menu' ? 26 : 58, ct = [me.x + fw[0] / fl * R * .62, me.y, me.z + fw[2] / fl * R * .62], up = Math.abs(E.uSunD[1]) > .95 ? [1, 0, 0] : [0, 1, 0]; let lv = M.look(V.add(ct, V.mul(E.uSunD, 200)), ct, up); const tx = 2 * R / G.shSize; lv[12] = Math.round(lv[12] / tx) * tx; lv[13] = Math.round(lv[13] / tx) * tx; const sm = M.mul(M.ortho(R, 20, 380), lv);
  gl.bindFramebuffer(gl.FRAMEBUFFER, G.shF); gl.viewport(0, 0, G.shSize, G.shSize); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(G.dep.p); G.set(G.dep, { uVP: sm, uM: M.id() });
  W3.meshes.forEach((o, i) => { if (i && !o.water && !o.far) G.draw(o.m); }); for (const o of W3.insts) { if (o.name === 'globo' || o.name === 'velero') continue; G.cull(o.m, q => { const a = q[0] - ct[0], b = q[2] - ct[2]; return a * a + b * b < (R + 24) ** 2 * 1.6; }); G.draw(o.m); } for (const c of cars) if (Math.hypot(c.x - ct[0], c.z - ct[2]) < R * 1.5) drawCar(c, G.dep, true);
  // escena
  gl.bindFramebuffer(gl.FRAMEBUFFER, G.tg[0].f); gl.viewport(0, 0, G.w, G.h); gl.clear(gl.DEPTH_BUFFER_BIT); gl.useProgram(G.main.p); const pr = G.main, hd = [Math.sin(me.th), -.06, Math.cos(me.th)];
  G.set(pr, { ...E, uVP: vp, uSM: sm, uEye: cam.e, uFog: W3.def.fog, uTime: clock, uTint: [1, 1, 1], uShOn: 1, uTex: 0, uTexM: 1, uSh: 2, uM: M.id(), uBrake: 0, uLamp: 0, uWater: 0, uWet: 0, uSway: 0, uArchX: 99, uDoor: [0, 0, 0, 0], uHP: [me.x + hd[0] * 2, me.y + .75, me.z + hd[2] * 2], uHD: V.norm(hd), uHI: W3.ti === 2 ? 3 : 0 }); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, G.shT);
  for (const c of cars) if (Math.hypot(c.x - cam.e[0], c.z - cam.e[2]) < 420 && !(c === me && S.cam === 1 && S.mode === 'race')) drawCar(c, pr); G.set(pr, { uM: M.id(), uBrake: 0, uLamp: 0 });
  for (const o of W3.insts) { const lim = o.near ? o.near * (G.scale < .7 ? .6 : 1) : 900, l2 = lim * lim; G.cull(o.m, q => { const a = q[0] - cam.e[0], b = q[2] - cam.e[2], d = a * a + b * b; return d < l2 && (d < 2500 || a * -Z[0] + b * -Z[2] > -30); }); if (!o.m.ic) continue; G.bind(o.tex || G.white, o.tm); const by = o.bob ? (o.bob === 1 ? Math.abs(Math.sin(clock * 5)) * .16 : Math.sin(clock * .7) * o.bob) : 0; G.set(pr, { uTint: o.tint || [1, 1, 1], uSway: o.sway || 0, uM: by ? M.T(0, by, 0) : M.id() }); G.draw(o.m); }
  G.set(pr, { uTint: [1, 1, 1], uSway: 0, uM: M.id() }); for (const o of W3.meshes) { G.bind(o.tex || G.white, o.tm); G.set(pr, { uWater: o.water ? 1 : 0, uWet: o.wet ? 1 : 0, uFog: o.far ? W3.def.fog * .55 : W3.def.fog }); G.draw(o.m); }
  // cielo
  gl.useProgram(G.skyP.p); const ty = Math.tan(fov / 2); G.set(G.skyP, { ...E, uX: X, uY: Y, uZ: Z, uPj: [ty * A, ty, cam.ox, cam.oy], uTime: clock }); gl.bindVertexArray(G.empty); gl.depthMask(false); gl.drawArrays(gl.TRIANGLES, 0, 3);
  // huellas, charcos de luz y sombra de contacto
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); let n = 0; const vtx = (x, y, z, r, g, b, a) => { fdata[n * 7] = x; fdata[n * 7 + 1] = y; fdata[n * 7 + 2] = z; fdata[n * 7 + 3] = r; fdata[n * 7 + 4] = g; fdata[n * 7 + 5] = b; fdata[n * 7 + 6] = a; n++; };
  if (skN) { fdata.set(skid.subarray(0, skN * 42)); n = skN * 6; } for (const c of cars) { const d = Math.hypot(c.x - cam.e[0], c.z - cam.e[2]); if (d > 90) continue; const s = Math.sin(c.th), k = Math.cos(c.th), up = Math.sin(c.pit), at = (x, z) => [c.x + k * x + s * z, c.y + .03 - up * z - Math.sin(c.roll) * -x * 1, c.z - s * x + k * z]; const o = at(0, 0); for (let i = 0; i < 14; i++) { const p = i / 14 * 6.283, q = (i + 1) / 14 * 6.283, a = at(Math.cos(p) * 1.35, Math.sin(p) * 2.85), b = at(Math.cos(q) * 1.35, Math.sin(q) * 2.85); vtx(...o, 0, 0, 0, .8); vtx(...a, 0, 0, 0, 0); vtx(...b, 0, 0, 0, 0); } }
  for (const p of W3.pools) { const d = Math.hypot(p[0] - cam.e[0], p[2] - cam.e[2]); if (d > 210 || n > SK * 6 + 560) continue; const f = .4 * smooth(210, 140, d); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283, b = (i + 1) / 12 * 6.283; vtx(p[0], p[1] + .05, p[2], f, f * .8, f * .5, 0); vtx(p[0] + Math.cos(a) * 7, p[1] + .05, p[2] + Math.sin(a) * 7, 0, 0, 0, 0); vtx(p[0] + Math.cos(b) * 7, p[1] + .05, p[2] + Math.sin(b) * 7, 0, 0, 0, 0); } }
  G.flats(vp, fdata, n); PT.forEach((p, i) => { const f = 1 - p.t / p.life, o = i * 9; pdata[o] = p.x; pdata[o + 1] = p.y; pdata[o + 2] = p.z; pdata[o + 3] = p.size; pdata[o + 4] = p.col[0]; pdata[o + 5] = p.col[1]; pdata[o + 6] = p.col[2]; pdata[o + 7] = p.a * (p.k && p.grow > .01 ? f * Math.min(1, p.t * 8) : Math.min(1, f * 2)); pdata[o + 8] = p.k; }); G.particles(vp, X, Y, pdata, PT.length);
  netTags(vp); gl.disable(gl.BLEND); gl.depthMask(true); const v = me.vf || 0; blurA = lerp(blurA, S.mode === 'race' ? smooth(45, 95, v) * .05 + me.nOn * .075 : 0, .1); G.post(blurA, .5 + cam.ox / 2, .5 + cam.oy / 2, fade = Math.min(1, fade + dt * 2.2));
}

// ---- HUD
let mapBase = null; const GA = 2 * Math.PI * 46 * .75;
function drawMapBase() { const c = $('map'), q = 2, w = c.width = 130 * q, h = c.height = 130 * q; mapBase = document.createElement('canvas'); mapBase.width = w; mapBase.height = h; const x = mapBase.getContext('2d'); x.lineJoin = 'round'; for (const [col, lw] of [['rgba(23,24,28,.65)', 11 * q / 1.4], ['#f4f2ea', 5 * q / 1.2]]) { x.strokeStyle = col; x.lineWidth = lw; x.beginPath(); W3.P.forEach((p, i) => { const [a, b] = mp(p, w); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.closePath(); x.stroke(); } const [a, b] = mp(W3.P[0], w); x.fillStyle = '#e8242b'; x.fillRect(a - 9, b - 3, 18, 6); }
function mp(p, w) { const m = W3.map; return [w / 2 - (p.x - m.x) * m.s * w * .86, w / 2 - (p.z - m.z) * m.s * w * .86]; }
let hudT = 0; function hud(dt) {
  if (S.mode === 'menu' || S.mode === 'load') return; const o = order(), pos = o.indexOf(me) + 1, v = Math.max(0, Math.abs(me.vf || 0)) * 3.6; $('spd').textContent = Math.round(v); $('tac').style.strokeDashoffset = GA * (1 - clamp(me.rpm, 0, 1)); $('tac').style.stroke = me.rpm > .9 ? '#ff3b30' : '#fff'; $('nb').style.transform = `scaleX(${me.nit})`; $('nb').parentNode.classList.toggle('full', me.nit > .98); $('gear').textContent = me.vf < -.5 ? 'R' : me.gear;
  hudT -= dt; if (hudT > 0) return; hudT = .08; $('pos').textContent = pos; $('posN').textContent = '/' + cars.length; $('lap').textContent = `Vuelta ${clamp(me.laps.length + 1, 1, W3.def.laps)} de ${W3.def.laps}`; $('tim').textContent = fmt(me.done || time); $('bst').textContent = S.best[S.track] ? 'Récord ' + fmt(S.best[S.track]) : 'Sin récord'; $('reb').classList.toggle('on', me.draft > .4);
  const c = $('map'), x = c.getContext('2d'), w = c.width; x.clearRect(0, 0, w, w); x.drawImage(mapBase, 0, 0); for (const k of o.slice().reverse()) { const [a, b] = mp(k, w); x.beginPath(); x.arc(a, b, k === me ? 10 : 7, 0, 7); x.fillStyle = k === me ? '#e8242b' : k.o.a; x.fill(); x.lineWidth = 3; x.strokeStyle = k === me ? '#fff' : '#17181c'; x.stroke(); }
}

// ---- Menú
function show(id) { $('menu').hidden = id !== 'menu'; $('hud').hidden = id !== 'hud'; $('hud').classList.remove('dim'); document.body.classList.toggle('tac', touch); }
function goMenu() { S.mode = 'menu'; cup = null; cars = [me]; $('end').hidden = $('pause').hidden = $('lights').hidden = true; dressMe(); cars = [me]; place(me, -4, 0); show('menu'); ui(); fade = 0; }
function trackSVG(i) { const { P } = buildPath(TRACKS[i].pts); let a = 1e9, b = -1e9, c = 1e9, d = -1e9; P.forEach(p => { a = Math.min(a, p.x); b = Math.max(b, p.x); c = Math.min(c, p.z); d = Math.max(d, p.z); }); const s = 84 / Math.max(b - a, d - c), pt = P.filter((_, k) => k % 6 === 0).map(p => `${(50 - (p.x - (a + b) / 2) * s).toFixed(1)},${(50 - (p.z - (c + d) / 2) * s).toFixed(1)}`).join(' '); return `<svg viewBox="0 0 100 100" aria-hidden="true"><polygon points="${pt}" fill="none" stroke="currentColor" stroke-width="7" stroke-linejoin="round"/></svg>`; }
const TSVG = TRACKS.map((_, i) => trackSVG(i));
function ui() {
  const c = CARS[S.car]; $('go').textContent = NET.R ? 'Sala ' + NET.code : 'Correr'; $('cup').hidden = !!NET.R; $('online').textContent = NET.R ? `${NET.peers.length} en la sala` : 'En línea'; if (NET.R && S.mode === 'menu') NET.R.presence({ c: myCar() }); $('cn').textContent = c.name; $('cl').innerHTML = CARS.map((q, i) => `<button class="chip" data-k="car" data-v="${i}" aria-pressed="${i === S.car}">${q.name}</button>`).join(''); { const l = $('cl'), q = l.children[S.car]; l.scrollLeft = q.offsetLeft - l.offsetLeft - (l.clientWidth - q.offsetWidth) / 2; } $('ck').textContent = c.kind; $('cd').textContent = c.txt; $('stats').innerHTML = [['Velocidad', (c.top - 72) / 20], ['Aceleración', (c.acc - 20) / 13], ['Curvas', (c.hand - .7) / .48], ['Derrape', (c.drift - .5) / .88]].map(([n, v]) => `<div><span>${n}</span><b><i style="width:${Math.round(clamp(v, .1, 1) * 100)}%"></i></b></div>`).join('');
  const sw = (id, cur, k) => $(id).innerHTML = PAINTS.map((p, i) => `<button class="sw" data-k="${k}" data-v="${i}" style="--c:${p}" aria-pressed="${i === cur}" aria-label="Color ${i + 1}"></button>`).join(''); sw('pa', S.paint, 'paint'); sw('pb', S.acc, 'acc');
  $('lv').innerHTML = LIV.map((n, i) => `<button class="chip" data-k="liv" data-v="${i}" aria-pressed="${i === S.liv}">${n}</button>`).join(''); $('nm').textContent = S.num;
  $('tk').innerHTML = TRACKS.map((t, i) => `<button class="trk" data-k="track" data-v="${i}" aria-pressed="${i === S.track}" style="--c:${t.col}">${TSVG[i]}<span><b>${t.name}</b>${t.sub}<em>${S.best[i] ? 'Récord ' + fmt(S.best[i]) : 'Sin récord todavía'}</em></span></button>`).join(''); $('df').innerHTML = DIF.map((d, i) => `<button class="chip" data-k="diff" data-v="${i}" aria-pressed="${i === S.diff}">${d[0]}</button>`).join('');
  document.querySelectorAll('[data-sn]').forEach(b => { b.textContent = 'Sonido: ' + (S.snd ? 'sí' : 'no'); }); document.querySelectorAll('[data-mu]').forEach(b => { b.textContent = 'Música: ' + (S.mus ? 'sí' : 'no'); }); $('aut').textContent = 'Acelerar solo: ' + (S.auto ? 'sí' : 'no'); $('bG').hidden = S.auto; SND.on = S.snd; SND.mus = S.mus; SND.vol();
}
function tab(n) { document.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === n)); document.querySelectorAll('.pg').forEach(p => p.hidden = p.id !== 'p-' + n); }
function pause(on) { if (NET.racing) { if (S.mode === 'menu' || S.mode === 'end') return; $('pause').hidden = !on; $('rst').hidden = true; $('toM').textContent = 'Volver a la sala'; if (on) ui(); return; } $('rst').hidden = false; $('toM').textContent = 'Salir al menú'; if (on && (S.mode === 'race' || S.mode === 'count')) { S.prev = S.mode; S.mode = 'pause'; $('pause').hidden = false; ui(); } else if (!on && S.mode === 'pause') { S.mode = S.prev; $('pause').hidden = true; } }
const rotX = e => $('app').classList.contains('rot') ? e.clientY : e.clientX;
function turn() { // acuesta el juego por dentro cuando la pantalla sigue parada
  if (document.activeElement && document.activeElement.tagName === 'INPUT') return; // el teclado encoge la pantalla
  const v = innerHeight > innerWidth; $('app').classList.toggle('vert', v); $('app').classList.toggle('rot', v && S.land); document.querySelectorAll('[data-gir]').forEach(b => b.textContent = S.land ? 'Ponerlo parado' : 'Jugar acostado'); camP = null;
}
function bindUI() {
  netBind();  turn(); addEventListener('resize', turn); addEventListener('focusout', () => setTimeout(turn, 350)); document.querySelectorAll('[data-gir]').forEach(b => b.onclick = e => { e.stopPropagation(); S.land = !S.land; turn(); save(); ui(); });
  $('menu').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.tab) return tab(d.tab); if (d.k) { const v = +d.v; if (d.k === 'track') { if (S.track !== v) { setTrack(v); place(me, -4, 0); fade = 0; } } else S[d.k] = v; if (['paint', 'acc', 'liv', 'car'].includes(d.k)) { redress(); } ui(); save(); } });
  const redress = () => { const o = orbit; dressMe(); cars = [me]; place(me, -4, 0); orbit = o; };
  const nc = d => { S.car = (S.car + d + CARS.length) % CARS.length; redress(); ui(); save(); }; $('prev').onclick = () => nc(-1); $('next').onclick = () => nc(1); const nn = d => { S.num = (S.num + d + 99) % 100 || (d > 0 ? 1 : 99); redress(); ui(); save(); }; $('nm-').onclick = () => nn(-1); $('nm+').onclick = () => nn(1);
  $('go').onclick = () => { if (NET.R) { $('sala').hidden = false; netUI(); return; } cup = null; startRace(); }; $('cup').onclick = () => { cup = { i: 0, pts: {} }; S.track = 0; startRace(); };
  $('again').onclick = () => { if (NET.racing) return netBack(); if (cup) { if (cup.i >= 2) cup = { i: 0, pts: {} }; else cup.i++; S.track = cup.i; } startRace(); }; $('toM').onclick = () => NET.racing ? netBack() : goMenu(); $('toM2').onclick = () => { if (NET.racing) { netLeave(); ui(); } goMenu(); }; $('res').onclick = () => pause(false); $('rst').onclick = () => { if (cup) { } startRace(); }; $('bP').onclick = () => pause(true); $('bC').onclick = () => { S.cam = (S.cam + 1) % 3; camP = null; save(); };
  document.querySelectorAll('[data-sn]').forEach(b => b.onclick = () => { S.snd = !S.snd; SND.init(); ui(); save(); }); document.querySelectorAll('[data-mu]').forEach(b => b.onclick = () => { S.mus = !S.mus; SND.init(); ui(); save(); }); $('aut').onclick = () => { S.auto = !S.auto; ui(); save(); };
  const hold = (id, k) => { const b = $(id), f = v => e => { e.preventDefault(); inp[k] = v; b.classList.toggle('dn', !!v); if (v) try { b.setPointerCapture(e.pointerId); } catch (x) { } }; b.addEventListener('pointerdown', f(1)); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, f(0)); b.addEventListener('contextmenu', e => e.preventDefault()); }; hold('bL', 'l'); hold('bR', 'r'); hold('bB', 'b'); hold('bD', 'd'); hold('bN', 'n'); hold('bG', 'g');
  const K = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'g', KeyW: 'g', ArrowDown: 'b', KeyS: 'b', Space: 'd', ShiftLeft: 'n', ShiftRight: 'n', KeyN: 'n', KeyQ: 'look' };
  addEventListener('keydown', e => { if (S.mode === 'menu') return; if (K[e.code]) { inp[K[e.code]] = 1; touch = false; document.body.classList.remove('tac'); e.preventDefault(); } if (e.repeat) return; if (e.code === 'KeyC') $('bC').click(); if (e.code === 'KeyR') inp.reset = 1; if (e.code === 'KeyP' || e.code === 'Escape') pause(NET.racing ? $('pause').hidden : S.mode !== 'pause'); }); addEventListener('keyup', e => { if (K[e.code]) inp[K[e.code]] = 0; });
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && !touch) { touch = true; document.body.classList.toggle('tac', true); } }, true); addEventListener('blur', () => { for (const k in inp) inp[k] = 0; if (!NET.racing) pause(true); }); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (!NET.racing) pause(true); SND.ctx && SND.ctx.suspend(); } else SND.ctx && SND.ctx.resume(); });
  let px = null; $('gl').addEventListener('pointerdown', e => { px = rotX(e); dragO = 1; }); addEventListener('pointermove', e => { if (px !== null) { orbit -= (rotX(e) - px) * .011; px = rotX(e); } }); addEventListener('pointerup', () => { px = null; dragO = 0; });
  $('gl').addEventListener('webglcontextlost', e => { e.preventDefault(); $('load').hidden = false; $('load').textContent = 'Se perdió la imagen. Vuelve a abrir el juego.'; });
}
let lastT = 0, slow = 0, frames = 0; function loop(t) {
  requestAnimationFrame(loop); const raw = (t - lastT) / 1000; lastT = t; if (window.__hold) return; const dt = clamp(raw, .001, NET.racing ? .12 : .05); if (raw < .2 && ++frames > 40) { slow = lerp(slow || raw, raw, .04); if (slow > .027 && G.scale > .5) { G.scale = Math.max(.5, G.scale - .12); slow = 0; frames = 0; } }
  advance(dt); render(dt);
}
function advance(dt) { if (NET.racing && (S.mode === 'race' || S.mode === 'end')) time = (performance.now() - NET.t0) / 1000; // en línea manda el reloj real
  if (S.mode !== 'pause' && S.mode !== 'load') { const n = Math.ceil(dt / .009); for (let i = 0; i < n; i++) tick(dt / n); } netTick(dt); hud(dt); const act = ['race', 'count', 'end', 'wait'].includes(S.mode); SND.engine(me.rpm, me.thr, act, S.mode !== 'count' && S.mode !== 'wait' ? clamp((Math.abs(me.slip) - 3) / 7, 0, 1) : 0, Math.min(1, Math.abs(me.vf || 0) / 85), me.nOn, me.c.ev); }
async function boot() {
  if (!G.init($('gl'))) { $('load').textContent = 'Este navegador no puede mostrar gráficos 3D (WebGL2). Prueba con Chrome o Safari actualizados.'; return; }
  try { await Promise.race([document.fonts.load('italic 900 40px "Barlow Condensed"'), new Promise(r => setTimeout(r, 1800))]); } catch (e) { } const wait = () => new Promise(r => setTimeout(r, 15));
  mkTextures(); for (let i = 0; i < CARS.length; i++) { $('load').textContent = `Armando coches… ${i + 1} de ${CARS.length}`; await wait(); carModel(i); } $('load').textContent = 'Preparando la pista…'; await wait(); setTrack(S.track); dressMe(); place(me, -4, 0); bindUI(); tab('coche'); goMenu(); $('load').hidden = true; requestAnimationFrame(t => { lastT = t; loop(t); });
}
boot().catch(e => { $('load').hidden = false; $('load').textContent = 'No se pudo iniciar el juego: ' + e.message; throw e; });
