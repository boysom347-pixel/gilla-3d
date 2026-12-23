// Multijugador en línea: salas con código de 4 números. Fuera de Claude usa Firebase (el mismo proyecto de GILLA 3D); dentro de Claude, las salas de Claude.
'use strict';
const NET = { base: null, R: null, code: '', id: null, peers: [], hostId: null, race: 0, racing: false, joinAt: 0, isH: false, sendT: 0, name: '', busy: false, err: '', wait0: 0, off: null };
const FB = { apiKey: "AIzaSyB_eMajBSVBji13XBOmQHbH8T09Xr0iQYI", authDomain: "gilla-3d-cd766.firebaseapp.com", databaseURL: "https://gilla-3d-cd766-default-rtdb.firebaseio.com", projectId: "gilla-3d-cd766", appId: "1:458731806398:web:630f8122b14f0c8179c8ef" };
try { NET.name = localStorage.getItem('uc_nombre') || localStorage.getItem('mm_mp_nm') || ''; } catch (e) { } if (!NET.name) NET.name = 'PILOTO ' + (100 + Math.floor(Math.random() * 900));
const cleanName = s => String(s == null ? '' : s).replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, 12).toUpperCase() || 'PILOTO';

function loadJS(u) { return new Promise((ok, no) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => no(new Error('red')); document.head.appendChild(s); }); }
async function netBase() {
  if (NET.base) return NET.base;
  if (window.claude && typeof window.claude.use === 'function') { const r = await Promise.race([window.claude.use('room'), new Promise(ok => setTimeout(() => ok(null), 15000))]); if (!r) throw new Error('Aquí no se puede conectar. Para jugar con amigos, abran los dos el link de GitHub del juego.'); return NET.base = { join: c => r.join('uc-' + c) }; }
  try { if (!window.firebase) await loadJS('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js'); if (!firebase.database) await loadJS('https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js'); } catch (e) { throw new Error('No hay conexión. Revisa tu internet y abre el link en Chrome o Safari.'); }
  if (!firebase.apps.length) firebase.initializeApp(FB); const db = firebase.database(); let skew = 0; db.ref('.info/serverTimeOffset').on('value', s => { skew = s.val() || 0; });
  return NET.base = {
    join: async code => {
      const id = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4), root = db.ref('salas/uc_' + code + '/peers'), mine = root.child(id); let cur = {}, last = 0, tm = null, gone = false; mine.onDisconnect().remove();
      const flush = () => { tm = null; last = Date.now(); return gone ? Promise.resolve() : mine.set({ p: JSON.stringify(cur), t: firebase.database.ServerValue.TIMESTAMP }); };
      await Promise.race([flush(), new Promise((_, no) => setTimeout(() => no(new Error('La sala no contesta. Revisa tu internet e intenta otra vez.')), 12000))]); const keep = setInterval(() => { if (!tm) flush().catch(() => { }); }, 12000);
      return {
        presence(o) { for (const k in o) if (o[k] === null) delete cur[k]; else cur[k] = o[k]; if (!tm) tm = setTimeout(() => flush().catch(() => { }), Math.max(0, 95 - (Date.now() - last))); return Promise.resolve(); },
        onPeers(fn) { const h = s => { const v = s.val() || {}, now = Date.now() + skew, out = []; for (const k in v) { const q = v[k]; if (!q || typeof q.p !== 'string' || q.p.length > 4000 || (k !== id && q.t && now - q.t > 40000)) continue; try { out.push({ peer: k, sameTab: k === id, presence: JSON.parse(q.p) }); } catch (e) { } } fn({ peers: out }); }; root.on('value', h); return () => root.off('value', h); },
        leave() { gone = true; clearTimeout(tm); clearInterval(keep); return mine.remove().catch(() => { }); }
      };
    }
  };
}
const num = (x, a, b, d = 0) => typeof x === 'number' && isFinite(x) ? clamp(x, a, b) : d, int = (x, a, b, d = 0) => Math.round(num(x, a, b, d));
const myCar = () => [S.car, S.paint, S.acc, S.liv, S.num];
async function netJoin(code, create) {
  if (NET.busy) return; NET.busy = true; NET.err = ''; netUI(); netLeave();
  try {
    const b = await netBase(), R = await b.join(code); if (!R) throw new Error('No se pudo entrar a la sala.'); NET.R = R; NET.code = code; NET.joinAt = Date.now(); NET.isH = !!create; NET.peers = []; NET.race = 0;
    R.presence({ v: 1, n: cleanName(NET.name), j: NET.joinAt, h: NET.isH, c: myCar() }); NET.off = R.onPeers(netPeers);
    if (!create) setTimeout(() => { if (NET.R === R && NET.peers.length < 2 && !NET.isH) { NET.err = `No hay nadie en la sala ${code}. Revisa el código o pide que la abran.`; netLeave(); netUI(); } }, 5000);
  } catch (e) { NET.err = e && e.message && e.message.length < 140 && !/[a-z]_[a-z]|permission/i.test(e.message) ? e.message : 'No se pudo conectar a la sala. Intenta otra vez.'; }
  NET.busy = false; netUI(); ui();
}
function netLeave() { const R = NET.R; if (NET.off) try { NET.off(); } catch (e) { } NET.off = null; NET.R = null; NET.code = ''; NET.peers = []; NET.hostId = null; NET.isH = false; NET.racing = false; NET.race = 0; if (R) try { R.leave(); } catch (e) { } }
const amHost = () => NET.R && NET.hostId === NET.id, inRace = p => p.d.rd === NET.race && NET.race;
function netPeers(ch) {
  const L = ch.peers.filter(p => p.presence && p.presence.v === 1).map(p => ({ id: p.peer, me: !!p.sameTab, d: p.presence, j: num(p.presence.j, 0, 9e15, 9e15), n: cleanName(p.presence.n) })).sort((a, b) => a.j - b.j || (a.id < b.id ? -1 : 1)); const mine = L.find(p => p.me); if (!mine) return; NET.id = mine.id;
  const hs = L.filter(p => p.d.h === true); let h = hs[0]; if (!h && (Date.now() - NET.joinAt > 2500 || NET.isH)) h = L[0]; NET.hostId = h ? h.id : null; const nh = NET.hostId === NET.id; if (NET.R && nh !== (mine.d.h === true)) { NET.isH = nh; NET.R.presence({ h: nh }); }
  const before = NET.peers; NET.peers = L; if (!nh && L.length > 6 && L.indexOf(mine) > 5) { NET.err = 'La sala está llena (caben 6).'; netLeave(); netUI(); ui(); return; }
  const H = L.find(p => p.id === NET.hostId), r = H && H.d.race; if (r && typeof r === 'object' && Number.isInteger(r.id) && r.id !== NET.race && r.id !== NET.lastRace && Array.isArray(r.g) && r.g.includes(NET.id)) netPrepare(r);
  if (NET.racing) {
    for (const p of L) if (!p.me && inRace(p)) { const c = cars.find(c => c.net === p.id); if (c) netApply(c, p.d.s); }
    for (const p of before) if (!p.me && !L.some(q => q.id === p.id && (inRace(q) || !inRace(p)))) { const c = cars.find(c => c.net === p.id); if (c && !c.done) { cars = cars.filter(q => q !== c); if (S.mode !== 'end') msg(p.n + ' se salió', 2); } }
    const A = netAuth(); if (A && A.id !== NET.id && Array.isArray(A.d.b)) A.d.b.slice(0, 5).forEach((s, i) => { const c = cars.find(c => c.net === 'b' + i); if (c) netApply(c, s); }); for (const c of cars) if (typeof c.bot === 'number') c.remote = !(A && A.id === NET.id);
    if (S.mode === 'wait' && H && H.d.go === NET.race) netGo();
  }
  const key = L.map(p => p.id + p.n + JSON.stringify(p.d.c) + p.d.rd).join() + NET.hostId; if (key !== NET.key) { NET.key = key; netUI(); if (S.mode === 'menu') ui(); }
}
function netAuth() { const r = NET.peers.filter(p => inRace(p) || p.me); return r.find(p => p.id === NET.hostId) || r[0]; } // quién mueve a los rivales de la computadora
function netStart() { // solo el anfitrión
  const g = NET.peers.slice(0, 6).map(p => p.id), used = NET.peers.map(p => int((p.d.c || [])[0], 0, CARS.length - 1)), free = CARS.map((_, i) => i).filter(i => !used.includes(i)).sort(() => Math.random() - .5), b = NET.bots === false ? [] : RIV.slice(0, 6 - g.length).map((_, i) => free[i % free.length]);
  g.sort(() => Math.random() - .5); NET.R.presence({ race: { id: 1 + Math.floor(Math.random() * 1e9), t: S.track, d: S.diff, g, b }, go: null }); 
}
function netPrepare(r) {
  NET.race = r.id; NET.racing = true; NET.wait0 = performance.now(); cup = null; SND.init(); $('sala').hidden = $('end').hidden = $('pause').hidden = true; $('load').hidden = false; $('load').textContent = 'Preparando la carrera…'; S.mode = 'load';
  setTimeout(() => {
    if (NET.race !== r.id) { $('load').hidden = true; return; } S.track = int(r.t, 0, 2); S.diff = int(r.d, 0, 2, 1); const pal = cars.filter(c => !c.human && c.tex).map(c => c.tex); setTrack(S.track); cars = [me]; let k = 0; const slots = [];
    r.g.slice(0, 6).forEach(id => { const p = NET.peers.find(p => p.id === id); if (!p) return; if (p.me) { slots.push(me); return; } const q = Array.isArray(p.d.c) ? p.d.c : [], c = mkCar(int(q[0], 0, CARS.length - 1), { a: PAINTS[int(q[1], 0, 9)], b: PAINTS[int(q[2], 0, 9)], l: int(q[3], 0, 4), n: int(q[4], 1, 99, 7) }, false, p.n); c.tex = paintCar(c.c, c.o, pal[k++], .5); c.net = p.id; c.remote = true; c.tag = p.n; cars.push(c); slots.push(c); });
    (Array.isArray(r.b) ? r.b : []).slice(0, 6 - slots.length).forEach((ci, i) => { const q = RIV[i], c = mkCar(int(ci, 0, CARS.length - 1), { a: PAINTS[q[1]], b: PAINTS[q[2]], l: q[3], n: q[4] }, false, q[0]); c.tex = paintCar(c.c, c.o, pal[k++], .5); c.net = 'b' + i; c.bot = i; c.skill = 1 - i * .016; c.bias = (i % 3 - 1) * 1.6; const A = netAuth(); c.remote = !(A && A.id === NET.id); cars.push(c); slots.unshift(c); });
    slots.forEach((c, g) => { place(c, -(9 + g * 8) / W3.ds - .5, g & 1 ? -3.4 : 3.4); resetCar(c); c.netT = -1; }); raceReset(); S.mode = 'wait'; $('load').hidden = true; msg('Esperando a los demás…', 99); NET.R && NET.R.presence({ rd: r.id, s: null, b: null });
  }, 60);
}
function netGo() { if (S.mode !== 'wait') return; msg(''); count = 4.2; S.mode = 'count'; }
const r2 = x => Math.round(x * 100) / 100, r3 = x => Math.round(x * 1000) / 1000;
const netEnc = c => [r2(time), r2(c.x), r2(c.z), r3(wrapA(c.th)), r2(c.vx), r2(c.vz), r3(c.yaw || 0), r2(c.prog), r2(c.st), (c.brk > .1 ? 1 : 0) | (c.nOn ? 2 : 0) | (c.dr > .3 ? 4 : 0), r2(c.done || 0)];
function netApply(c, a) {
  if (!Array.isArray(a) || a.length !== 11 || !a.every(x => typeof x === 'number' && isFinite(x) && Math.abs(x) < 1e6) || a[0] === c.netT || a[0] < c.netT) return; c.netT = a[0]; c.seen = 0; const age = clamp(time - a[0], 0, .35), y = clamp(a[6], -4, 4), h = y * age, s = Math.sin(h / 2), k = Math.cos(h / 2), vx = clamp(a[4], -140, 140), vz = clamp(a[5], -140, 140);
  const x = a[1] + (vx * k + vz * s) * age, z = a[2] + (vz * k - vx * s) * age, th = a[3] + h, S1 = Math.sin(h), K1 = Math.cos(h); c.vx = vx * K1 + vz * S1; c.vz = vz * K1 - vx * S1; c.nYaw = y; c.nSt = clamp(a[8], -1, 1); c.brk = a[9] & 1; c.nOn = a[9] & 2 ? 1 : 0; c.dr = a[9] & 4 ? .6 : 0; c.thr = 1;
  c.ex = x - c.x; c.ez = z - c.z; c.eth = wrapA(th - c.th); if (Math.hypot(c.ex, c.ez) > 16) { c.x = x; c.z = z; c.th = th; c.ex = c.ez = c.eth = 0; c.skL = null; c.idx = W3.w(Math.floor(a[7])); c.fr = 0; }
  c.prog = a[7] + Math.hypot(vx, vz) * age / W3.ds; if (a[10] > 0 && !c.done) c.done = a[10];
}
function stepRemote(c, dt) {
  c.seen = (c.seen || 0) + dt; if (c.seen > .8) { c.nYaw = 0; const f = Math.exp(-dt * 1.5); c.vx *= f; c.vz *= f; c.nOn = 0; } const y = (c.nYaw || 0) * dt, s = Math.sin(y), k = Math.cos(y), vx = c.vx * k + c.vz * s; c.vz = c.vz * k - c.vx * s; c.vx = vx; c.th += y; c.x += c.vx * dt; c.z += c.vz * dt;
  const q = Math.min(1, dt * 7); for (const [a, b] of [['x', 'ex'], ['z', 'ez'], ['th', 'eth']]) { const e = (c[b] || 0) * q; c[a] += e; c[b] = (c[b] || 0) - e; } c.st = lerp(c.st, c.nSt || 0, Math.min(1, dt * 10)); const S1 = Math.sin(c.th), C1 = Math.cos(c.th); c.slip = c.vx * C1 - c.vz * S1; locate(c); pose(c, dt, c.vx * S1 + c.vz * C1, c.nYaw || 0, Math.abs(c.lat) > HW + 1.4, Math.hypot(c.vx, c.vz));
}
function netTick(dt) { // se llama una vez por cuadro
  if (!NET.R) return; if (!NET.isH && !NET.hostId && NET.peers.length && Date.now() - NET.joinAt > 2600) netPeers({ peers: NET.peers.map(p => ({ peer: p.id, sameTab: p.me, presence: p.d })) }); if (!NET.racing) return;
  if (S.mode === 'wait' && amHost()) { const H = NET.peers.find(p => p.me), g = H && H.d.race && H.d.race.g || []; if (NET.peers.filter(p => g.includes(p.id)).every(inRace) || performance.now() - NET.wait0 > 12000) { NET.R.presence({ go: NET.race }); netGo(); } }
  if (S.mode === 'wait' && performance.now() - NET.wait0 > 25000) netGo();
  NET.sendT -= dt; if (NET.sendT <= 0 && (S.mode === 'race' || S.mode === 'end')) { NET.sendT = .1; const A = netAuth(), o = { s: netEnc(me) }; if (A && A.id === NET.id) o.b = cars.filter(c => typeof c.bot === 'number').sort((a, b) => a.bot - b.bot).map(netEnc); NET.R.presence(o); if (S.mode === 'end' && !$('end').hidden) endRows(); }
}
function netBack() { NET.lastRace = NET.race; NET.racing = false; NET.race = 0; if (NET.R) NET.R.presence({ rd: null, s: null, b: null, ...(NET.isH ? { race: null, go: null } : {}) }); goMenu(); $('sala').hidden = false; netUI(); }
function netTags(vp) { // nombres flotando sobre los demás jugadores
  const box = $('tags'), L = NET.racing && S.mode !== 'menu' ? cars.filter(c => c.tag) : []; while (box.children.length < L.length) box.appendChild(document.createElement('span')); [...box.children].forEach((e, i) => {
    const c = L[i]; if (!c) { e.style.display = 'none'; return; } const p = [c.x, c.y + c.c.hgt + .55, c.z], w = vp[3] * p[0] + vp[7] * p[1] + vp[11] * p[2] + vp[15]; if (w < 1 || w > 170) { e.style.display = 'none'; return; }
    const x = (vp[0] * p[0] + vp[4] * p[1] + vp[8] * p[2] + vp[12]) / w, y = (vp[1] * p[0] + vp[5] * p[1] + vp[9] * p[2] + vp[13]) / w; e.style.display = 'block'; e.textContent = c.tag; e.style.transform = `translate(${((x * .5 + .5) * $('app').clientWidth).toFixed(1)}px,${((.5 - y * .5) * $('app').clientHeight).toFixed(1)}px) translate(-50%,-100%) scale(${clamp(16 / w, .55, 1).toFixed(2)})`;
  });
}
// ---- Ventana de la sala
function netUI() {
  const on = !!NET.R; $('sOut').hidden = on; $('sIn').hidden = !on; $('sErr').textContent = NET.busy ? 'Conectando…' : NET.err; $('sNew').disabled = $('sJoin').disabled = NET.busy; if (!on) return; $('sCode').textContent = NET.code; const h = amHost(), H = NET.peers.find(p => p.id === NET.hostId), racing = NET.peers.some(p => p.d.rd && !p.me);
  $('sList').replaceChildren(...NET.peers.map(p => { const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span'), i = document.createElement('i'), q = Array.isArray(p.d.c) ? p.d.c : []; b.style.background = PAINTS[int(q[1], 0, 9)]; s.textContent = p.n + (p.me ? ' (tú)' : ''); i.textContent = p.d.rd ? 'corriendo' : CARS[int(q[0], 0, CARS.length - 1)].name; li.append(b, s, i); if (p.me) li.className = 'yo'; return li; }));
  $('sTk').hidden = $('sDf').hidden = !h; $('sTk').innerHTML = TRACKS.map((t, i) => `<button class="chip" data-t="${i}" aria-pressed="${i === S.track}">${t.name}</button>`).join(''); $('sDf').innerHTML = DIF.map((d, i) => `<button class="chip" data-d="${i}" aria-pressed="${i === S.diff}">${d[0]}</button>`).join('');
  $('sGo').hidden = !h; $('sGo').disabled = NET.peers.length < 2; $('sGo').textContent = NET.peers.length < 2 ? 'Esperando a alguien…' : 'Empezar carrera'; $('sMsg').textContent = h ? 'Tú escoges la pista. Los lugares vacíos los llenan rivales de la computadora.' : racing ? 'Hay una carrera en curso. Entras en la siguiente.' : H ? `${H.n} escoge la pista y empieza la carrera.` : 'Entrando…';
}
function netBind() {
  $('sNom0').value = cleanName(NET.name); $('sNom0').oninput = e => { NET.name = e.target.value; try { localStorage.setItem('uc_nombre', cleanName(NET.name)); } catch (x) { } }; $('online').onclick = () => { $('sala').hidden = false; netUI(); }; $('sX').onclick = $('sCar').onclick = () => { $('sala').hidden = true; if (document.activeElement) document.activeElement.blur(); };
  $('sNew').onclick = () => { SND.init(); netJoin(String(1000 + Math.floor(Math.random() * 9000)), true); }; $('sJoin').onclick = () => { SND.init(); const c = $('sCod').value.replace(/\D/g, ''); $('sCod').blur(); if (c.length !== 4) { NET.err = 'Escribe el código de 4 números.'; netUI(); return; } netJoin(c, false); }; $('sBye').onclick = () => { netLeave(); NET.err = ''; netUI(); ui(); }; $('sGo').onclick = netStart;
  $('sTk').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { S.track = +b.dataset.t; save(); netUI(); setTimeout(() => { setTrack(S.track); place(me, -4, 0); ui(); }, 20); } }; $('sDf').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { S.diff = +b.dataset.d; save(); netUI(); } };
}
