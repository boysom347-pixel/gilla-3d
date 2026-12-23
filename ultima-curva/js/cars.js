// Coches: carrocerías esculpidas por secciones, pintura en lienzo proyectada y ruedas detalladas
'use strict';
const CARS = [
  { id: 'centella', name: 'Centella', kind: 'Superdeportivo', txt: 'Motor atrás y alerón alto. Parejo en todo.', top: 84, acc: 25, hand: 1.0, drift: 1.0, len: 4.62, wid: 2.12, hgt: 1.3, wz: [1.38, -1.36], wr: [.345, .365], ww: [.27, .34], wx: [.82, .81], ar: .41, cy: .345,
    body: [[-2.29, .84, .40, .80, .82], [-2.22, .93, .30, .87, .87], [-1.95, .99, .22, .93, .91], [-1.36, 1.03, .15, .955, .90], [-.75, .985, .13, .87, .88], [-.1, .945, .12, .80, .84], [.6, .955, .12, .83, .79], [1.38, 1.0, .13, .885, .74], [1.85, .97, .14, .74, .59], [2.12, .86, .16, .53, .46], [2.27, .62, .22, .42, .40]],
    cab: [[-2.0, .52, .86, .88], [-1.5, .62, .88, 1.0], [-.95, .73, .86, 1.12], [-.4, .80, .83, 1.19], [.0, .81, .81, 1.17], [.45, .79, .78, 1.0], [.85, .73, .74, .80], [1.12, .62, .69, .66]],
    win: { a: .92, b: .1, c: -.62, d: -1.35, e: -.95, f: -1.75, p: -.48 }, wing: [-2.08, 1.24, .86, .30, .86], rim: 0 },
  { id: 'coyote', name: 'Coyote 69', kind: 'Muscle clásico', txt: 'Arranca durísimo y derrapa largo, pero le cuesta girar.', top: 81, acc: 28, hand: .9, drift: 1.25, len: 4.86, wid: 2.08, hgt: 1.42, wz: [1.47, -1.36], wr: [.35, .37], ww: [.26, .35], wx: [.82, .81], ar: .425, cy: .37,
    body: [[-2.42, .88, .42, .92, .94], [-2.34, .95, .34, .99, .99], [-1.9, .985, .28, 1.01, .99], [-1.36, 1.01, .22, 1.03, 1.0], [-.7, .97, .19, .96, .98], [0, .945, .18, .92, .96], [.7, .95, .18, .92, .96], [1.47, .985, .19, .95, .955], [2.0, .97, .22, .92, .90], [2.33, .94, .27, .86, .84], [2.42, .87, .34, .78, .78]],
    cab: [[-2.05, .70, .95, .96], [-1.55, .73, .97, 1.13], [-1.0, .76, .97, 1.31], [-.5, .78, .96, 1.38], [-.05, .78, .95, 1.37], [.25, .77, .94, 1.25], [.62, .74, .93, 1.0], [.8, .7, .9, .90]],
    win: { a: .70, b: .02, c: -1.12, d: -1.9, e: -1.0, f: -1.75, p: -.68 }, lip: [-2.32, 1.03, .92], rim: 1 },
  { id: 'colibri', name: 'Colibrí RX', kind: 'Rally compacto', txt: 'El que mejor gira. Menos velocidad en las rectas.', top: 77, acc: 27, hand: 1.14, drift: 1.12, len: 4.1, wid: 2.1, hgt: 1.58, wz: [1.27, -1.23], wr: [.345, .345], ww: [.26, .26], wx: [.83, .83], ar: .425, cy: .37,
    body: [[-2.03, .88, .40, .92, .94], [-1.95, .965, .32, 1.0, 1.0], [-1.6, .99, .27, 1.02, 1.0], [-1.23, 1.03, .22, 1.02, 1.0], [-.6, .955, .19, .95, .98], [0, .945, .19, .93, .96], [.6, .955, .19, .94, .96], [1.27, 1.03, .20, .97, .93], [1.65, .98, .22, .86, .83], [1.93, .88, .27, .72, .72], [2.04, .72, .34, .62, .62]],
    cab: [[-1.98, .72, .95, 1.05], [-1.86, .76, .96, 1.30], [-1.65, .79, .97, 1.46], [-1.1, .81, .96, 1.54], [-.4, .82, .95, 1.55], [.1, .81, .94, 1.50], [.5, .79, .93, 1.28], [.9, .75, .91, 1.0], [1.08, .7, .87, .88]],
    win: { a: .95, b: .2, c: -1.55, d: -1.9, e: -1.8, f: -2.0, p: -.45, p2: -1.1 }, wing: [-1.86, 1.64, .80, .26, .82], rim: 2 },
  { id: 'flecha', name: 'Flecha F-01', kind: 'Monoplaza', txt: 'El más rápido. Casi no derrapa, así que carga menos nitro.', top: 88, acc: 29, hand: 1.08, drift: .75, len: 5.1, wid: 2.1, hgt: 1.15, wz: [1.62, -1.5], wr: [.34, .355], ww: [.30, .39], wx: [.86, .83], ar: 0, cy: .35, open: 1,
    body: [[-2.1, .13, .28, .40, .46], [-1.7, .24, .16, .52, .66], [-1.0, .36, .1, .62, .84], [-.45, .42, .08, .64, .90], [.1, .42, .08, .62, .70], [.7, .38, .1, .60, .64], [1.4, .27, .14, .54, .57], [2.0, .19, .18, .42, .44], [2.42, .13, .2, .31, .32]], rim: 3 },
  { id: 'toro', name: 'Toro 88', kind: 'Stock car', txt: 'Pesado y aguantador. Los choques casi no lo mueven y aprovecha mejor el rebufo.', top: 85, acc: 24, hand: .9, drift: .85, mass: 1.6, draft: 2, len: 5.0, wid: 2.1, hgt: 1.38, wz: [1.48, -1.36], wr: [.36, .36], ww: [.29, .3], wx: [.83, .83], ar: .425, cy: .37,
    body: [[-2.48, .92, .34, .98, 1.0], [-2.4, .98, .24, 1.03, 1.04], [-1.95, 1.0, .18, 1.04, 1.04], [-1.36, 1.02, .14, 1.02, 1.0], [-.6, 1.0, .12, .96, .98], [.2, .99, .12, .93, .95], [.9, 1.0, .12, .93, .92], [1.48, 1.02, .12, .94, .87], [2.0, 1.0, .1, .84, .79], [2.35, .95, .1, .68, .66], [2.5, .82, .12, .54, .54]],
    cab: [[-2.1, .70, 1.0, 1.02], [-1.6, .76, 1.0, 1.16], [-1.05, .80, .98, 1.33], [-.5, .81, .96, 1.38], [0, .80, .94, 1.35], [.5, .77, .92, 1.12], [.88, .72, .9, .95], [1.05, .66, .87, .86]],
    win: { a: .8, b: .12, c: -1.2, e: -1.02, f: -1.8, p: -.55 }, exs: [], big: 1, vents: false, rim: 4 },
  { id: 'halcon', name: 'Halcón GT3', kind: 'GT3 de resistencia', txt: 'Pegadísimo al piso: entra a las curvas más rápido que casi todos.', top: 83, acc: 25.5, hand: 1.13, drift: .8, len: 4.78, wid: 2.16, hgt: 1.27, wz: [1.42, -1.34], wr: [.35, .36], ww: [.3, .34], wx: [.86, .85], ar: .42, cy: .355,
    body: [[-2.3, .86, .42, .84, .86], [-2.22, .96, .32, .90, .90], [-1.9, 1.02, .22, .95, .92], [-1.34, 1.06, .15, .96, .91], [-.7, .96, .12, .87, .88], [0, .93, .11, .83, .86], [.7, .95, .11, .86, .87], [1.42, 1.05, .12, .92, .83], [1.95, 1.0, .12, .78, .70], [2.25, .88, .14, .60, .56], [2.38, .66, .20, .46, .46]],
    cab: [[-1.95, .52, .88, .90], [-1.45, .64, .90, 1.04], [-.95, .75, .88, 1.19], [-.45, .79, .86, 1.26], [-.05, .79, .85, 1.24], [.35, .77, .84, 1.06], [.72, .71, .84, .88], [.92, .62, .80, .78]],
    win: { a: .68, b: 0, c: -.95, e: -.95, f: -1.7, p: -.55 }, exs: [[-.34, .36], [.34, .36]], noTop: 1, rim: 0 },
  { id: 'puro', name: 'Puro 67', kind: 'Fórmula clásico', txt: 'Ligero, sin alerones y con el motor al aire. Se resbala: es para manos finas.', top: 82, acc: 29, hand: .98, drift: 1.3, len: 4.3, wid: 1.95, hgt: 1.15, wz: [1.3, -1.25], wr: [.33, .35], ww: [.2, .28], wx: [.80, .80], ar: 0, cy: .35, open: 1,
    body: [[-.72, .36, .16, .60, .70], [-.4, .39, .14, .62, .78], [0, .40, .13, .62, .74], [.5, .37, .14, .60, .70], [1.1, .31, .17, .55, .64], [1.7, .24, .22, .47, .53], [2.05, .16, .27, .41, .44], [2.16, .09, .31, .38, .39]], rim: 5 },
  { id: 'ronin', name: 'Ronin 95', kind: 'Japonés de los 90', txt: 'Turbo, tracción atrás y alerón. El mejor para derrapar y llenar el nitro.', top: 80, acc: 26, hand: 1.04, drift: 1.38, len: 4.6, wid: 2.0, hgt: 1.31, wz: [1.36, -1.3], wr: [.34, .345], ww: [.27, .3], wx: [.80, .80], ar: .415, cy: .35,
    body: [[-2.28, .86, .42, .92, .94], [-2.2, .92, .34, .96, .97], [-1.8, .96, .25, .98, .97], [-1.3, 1.0, .19, .97, .95], [-.6, .93, .16, .90, .92], [.1, .92, .16, .87, .89], [.7, .93, .16, .87, .87], [1.36, 1.0, .16, .90, .82], [1.85, .96, .17, .77, .73], [2.15, .90, .20, .64, .63], [2.3, .76, .26, .54, .54]],
    cab: [[-1.7, .66, .93, .96], [-1.35, .71, .94, 1.12], [-.95, .75, .92, 1.26], [-.4, .77, .90, 1.31], [.05, .77, .89, 1.28], [.45, .75, .87, 1.07], [.82, .70, .86, .89], [1.02, .62, .83, .82]],
    win: { a: .76, b: .12, c: -1.05, e: -.95, f: -1.55, p: -.55 }, exs: [[.52, .31]], noTop: 1, rim: 6 },
  { id: 'baron', name: 'Barón S', kind: 'Sedán deportivo', txt: 'Cuatro puertas y motor fuerte. Estable y muy fácil de manejar.', top: 82, acc: 26, hand: 1.05, drift: .95, mass: 1.2, len: 4.85, wid: 2.0, hgt: 1.44, wz: [1.48, -1.42], wr: [.355, .355], ww: [.26, .28], wx: [.81, .81], ar: .42, cy: .36,
    body: [[-2.4, .88, .42, 1.0, 1.02], [-2.32, .94, .34, 1.05, 1.06], [-1.9, .97, .26, 1.06, 1.06], [-1.42, 1.0, .20, 1.04, 1.04], [-.6, .95, .18, .97, .99], [.2, .94, .18, .95, .97], [.9, .95, .18, .95, .96], [1.48, .99, .18, .96, .92], [2.0, .96, .19, .90, .84], [2.32, .90, .22, .78, .75], [2.42, .80, .30, .68, .68]],
    cab: [[-1.75, .70, 1.02, 1.04], [-1.4, .74, 1.02, 1.20], [-.95, .78, 1.0, 1.37], [-.35, .80, .98, 1.44], [.1, .80, .97, 1.41], [.5, .78, .96, 1.20], [.9, .73, .95, 1.0], [1.08, .66, .92, .91]],
    win: { a: .84, b: .2, c: -1.28, e: -.95, f: -1.6, p: -.18, p2: -.98 }, exs: [[-.6, .32], [-.46, .32], [.46, .32], [.6, .32]], four: 1, noTop: 1, vents: false, rim: 7 },
  { id: 'voltio', name: 'Voltio E', kind: 'Eléctrico deportivo', txt: 'Sale disparado y casi no suena. Una sola marcha, pura fuerza.', top: 78, acc: 33, hand: 1.02, drift: .9, mass: 1.25, ev: 1, len: 4.72, wid: 2.0, hgt: 1.36, wz: [1.5, -1.45], wr: [.36, .36], ww: [.27, .3], wx: [.82, .82], ar: .42, cy: .365,
    body: [[-2.32, .86, .40, .92, .95], [-2.22, .94, .30, .98, 1.0], [-1.45, 1.0, .17, 1.0, 1.0], [-.5, .94, .14, .91, .95], [.3, .93, .14, .88, .91], [.9, .95, .14, .90, .89], [1.5, 1.0, .14, .92, .82], [1.95, .95, .16, .78, .70], [2.22, .84, .20, .62, .58], [2.36, .62, .28, .50, .50]],
    cab: [[-2.15, .60, .94, .99], [-1.6, .70, .97, 1.15], [-1.0, .77, .96, 1.29], [-.35, .80, .93, 1.36], [.15, .80, .90, 1.32], [.65, .78, .88, 1.12], [1.1, .72, .87, .90], [1.35, .62, .82, .80]],
    win: { a: 1.02, b: .24, c: -1.35, e: -.9, f: -1.95, p: -.4 }, exs: [], noTop: 1, vents: false, rim: 8 },
  { id: 'quimera', name: 'Quimera V16', kind: 'Hiperauto', txt: 'Velocidad de locura. Su alerón se levanta solo cuando frenas.', top: 92, acc: 30, hand: .96, drift: .9, len: 4.82, wid: 2.18, hgt: 1.16, wz: [1.45, -1.4], wr: [.35, .375], ww: [.28, .37], wx: [.88, .85], ar: .425, cy: .36,
    body: [[-2.3, .86, .42, .84, .86], [-2.2, .98, .30, .90, .90], [-1.85, 1.05, .20, .96, .92], [-1.4, 1.08, .14, .975, .90], [-.8, 1.0, .11, .87, .86], [-.15, .92, .10, .76, .80], [.55, .95, .10, .79, .74], [1.45, 1.05, .11, .905, .68], [1.95, 1.0, .10, .72, .50], [2.25, .90, .10, .50, .40], [2.42, .66, .14, .34, .32]],
    cab: [[-1.9, .40, .84, .86], [-1.4, .54, .86, .99], [-.8, .70, .84, 1.10], [-.2, .78, .79, 1.16], [.2, .78, .76, 1.11], [.65, .75, .72, .93], [1.1, .66, .69, .72], [1.35, .54, .63, .60]],
    win: { a: 1.08, b: .22, c: -.6, e: -.85, f: -1.6, p: -.42 }, exs: [[-.13, .58], [.13, .58], [0, .69]], door: [-.42, .98, .25], active: 1, rim: 9 }
];
const PAINTS = ['#e01f26', '#f4f2ea', '#1557c9', '#ffb300', '#0c8f5a', '#17181c', '#f0561d', '#7b2fb8', '#12a5b8', '#e84a8a'];
const RIMC = [['#d9dbe0', '#2a2b30'], ['#c9ccd2', '#17181c'], ['#f2f2ee', '#d9dade'], ['#26272b', '#111216'], ['#e6b52a', '#17181c'], ['#c8ccd2', '#b8bcc4'], ['#f4f4f0', '#26272b'], ['#aeb3bb', '#17181c'], ['#d3d8de', '#1b1c20'], ['#33353b', '#d8a93a']];

function secPts(k) { // media sección inferior del coche
  const [W, b, s, c] = k, m = lerp(b, s, .52); return [[0, b], [W * .86, b], [W * .975, b + (s - b) * .13], [W, m], [W * .965, lerp(m, s, .72)], [W * .86, s], [W * .58, lerp(s, c, .55) + .012], [0, c]];
}
const AT = { w: 1024, h: 1280 };
function atlasUV(car, p, n) { // proyección al lienzo de pintura
  const L = car.len + .1, Hh = L * 320 / 1024, W = L * 448 / 1024, u = p[2] / L + .5, ax = Math.abs(n[0]), ay = Math.abs(n[1]), az = Math.abs(n[2]);
  if (ay > .62 && ay > az * .9) return [u, (640 + clamp(.5 - p[0] / W, 0, 1) * 447) / 1280];
  if (az > ax) { const FW = W, FH = 1.75; return [(n[2] > 0 ? 0 : .5) + clamp(n[2] > 0 ? .5 + p[0] / FW : .5 - p[0] / FW, .003, .997) * .5, (1089 + clamp(1 - p[1] / FH, 0, 1) * 190) / 1280]; }
  return [u, ((p[0] > 0 ? 0 : 320) + 1 + clamp(1 - p[1] / Hh, 0, 1) * 318) / 1280];
}
function shell(b, car, rows, arch) { // malla cerrada con pintura proyectada
  const R = rows.length, C = rows[0].length, N = [], P = rows.flat(); P.forEach(() => N.push([0, 0, 0])); const F = [];
  for (let r = 0; r < R - 1; r++) for (let c = 0; c < C - 1; c++) { const q = [r * C + c, r * C + c + 1, (r + 1) * C + c + 1, (r + 1) * C + c]; let n = V.cross(V.sub(P[q[2]], P[q[0]]), V.sub(P[q[3]], P[q[1]])); F.push([q, n]); q.forEach(k => N[k] = V.add(N[k], n)); }
  b.mat([1, 1, 1], 1, 1, arch ? 3 : 1);
  for (const [q, n0] of F) { if (V.len(n0) < 1e-9) continue; const n = V.norm(n0), k = b.n; for (const j of q) { const uv = atlasUV(car, P[j], n); b.vert(P[j], V.norm(N[j]), uv[0], uv[1]); } b.i.push(k, k + 1, k + 2, k, k + 2, k + 3); }
}
function bodyRows(car, R = 62, C = 24) {
  const f = profile(car.body), z0 = car.body[0][0], z1 = car.body[car.body.length - 1][0], rows = [];
  const row = (z, s) => { const k = f(z), pts = secPts(k), half = []; for (let c = 0; c <= C; c++) half.push(spline(pts, c / C)); const my = (k[1] + k[3]) / 2; const full = half.map(p => [p[0] * s, my + (p[1] - my) * s, z]); return full.concat(half.slice(0, -1).reverse().map(p => [-p[0] * s, my + (p[1] - my) * s, z])); };
  rows.push(row(z0, .0), row(z0, .55), row(z0, .94)); for (let r = 0; r <= R; r++) { const t = r / R; rows.push(row(lerp(z0, z1, t - Math.sin(t * Math.PI * 2) * .06), 1)); } rows.push(row(z1, .94), row(z1, .55), row(z1, 0));
  return rows;
}
function bodyX(car, z, y) { const pts = secPts(profile(car.body)(z)); let x = 0; for (let t = .1; t <= .85; t += .01) { const p = spline(pts, t), q = spline(pts, t + .01); if ((p[1] - y) * (q[1] - y) <= 0) { x = Math.max(x, p[0]); } } return x || spline(pts, .45)[0]; }
function wingFoil(b, w, y, z, ch, th, ang) { // perfil alar extruido
  b.at(M.chain(M.T(0, y, z), M.RX(ang))); const s = [[.5, 0], [.3, .55], [0, 1], [-.35, .7], [-.5, .1], [-.3, -.12], [0, -.2], [.3, -.12]];
  b.grid(2, 9, (r, c) => { const q = s[c % 8]; return [r ? w : -w, q[1] * th, q[0] * ch]; }); b.at();
}
function buildCar(car) {
  const b = new MB(), dk = '#141518', K = profile(car.body); shell(b, car, bodyRows(car), !car.open);
  const both = f => { f(1); f(-1); };
  if (car.id === 'puro') buildPuro(b, car); else if (car.open) buildFormula(b, car); else {
    const cf = profile(car.cab), z0 = car.cab[0][0], z1 = car.cab[car.cab.length - 1][0], rows = [];
    for (let r = 0; r <= 40; r++) {
      const z = lerp(z0, z1, r / 40), [w, be, ro] = cf(z), h = Math.max(.001, ro - be), tw = w * (1 - .3 * clamp(h / .42, 0, 1)), H = [];
      const pts = [[w * 1.02, be - .1], [w, be], [lerp(w, tw, .5) + .012, be + h * .45], [tw, be + h * .86], [tw * .84, ro - h * .035], [tw * .45, ro], [0, ro + .004]];
      for (let c = 0; c <= 16; c++) { const p = spline(pts, c / 16); H.push([p[0], p[1], z]); } rows.push(H.concat(H.slice(0, -1).reverse().map(p => [-p[0], p[1], z])));
    }
    shell(b, car, rows, false);
    // salpicaderas, interior de rueda
    car.wz.forEach((wz, wi) => both(s => {
      const A = [], R = car.ar, y0 = K(wz)[1]; for (let i = 0; i <= 22; i++) { const a = lerp(-.32, Math.PI + .32, i / 22), y = car.cy + Math.sin(a) * R, z = wz + Math.cos(a) * R; if (y < y0 + .01) continue; A.push([s * (bodyX(car, z, y) + .004), y, z]); }
      b.mat(car.id === 'colibri' ? '#1b1c20' : [1, 1, 1], car.id === 'colibri' ? .25 : .9); if (car.id !== 'colibri') b.mat(dk, .5); b.tube(A, car.id === 'colibri' ? .042 : .02, 7);
      b.mat('#060607', 0); b.grid(9, 3, (r, c) => { const a = lerp(-.25, Math.PI + .25, r / 8); return [s * lerp(.62, bodyX(car, wz, car.cy + R * .8) - .02, c / 2), car.cy + Math.sin(a) * (R + .012), wz + Math.cos(a) * (R + .012)]; });
      b.lathe([[0, s * .62], [R + .01, s * .62]], 14, 'x'); b.v.length; for (let q = b.n - 28; q < b.n; q++) { b.v[q * 14 + 1] += car.cy; b.v[q * 14 + 2] += wz; }
    }));
    // faldón, difusor, espejos, manijas, escapes
    const zr = car.body[0][0], zf = car.body[car.body.length - 1][0], fl = K(0)[1];
    b.mat(dk, .35); both(s => { b.box(s * (K(0)[0] - .02), fl + .015, (car.wz[0] + car.wz[1]) / 2, .1, .07, car.wz[0] - car.wz[1] - car.ar * 2 - .06); });
    b.grid(2, 13, (r, c) => { const t = c / 12 * 2 - 1, z = zf - .12 - Math.abs(t) ** 2.4 * .42; return [t * K(1.9 > zf ? zf - .15 : 1.9)[0] * 1.0, K(zf - .3)[1] - .035, r ? z + .16 : z - .5]; });
    b.box(0, .2, 0, 1.5, .05, car.len * .8);
    for (let i = -3; i <= 3; i++) b.box(i * .2, K(zr + .2)[1] - .03, zr + .17, .022, .15, .34);
    both(s => {
      const mz = car.win.a - .28, by = profile(car.cab)(mz), mx = by[0] + .02; b.mat(dk, .5); b.tube([[s * (mx - .03), by[1] + .03, mz], [s * (mx + .13), by[1] + .09, mz + .02]], .017, 6);
      b.at(M.chain(M.T(s * (mx + .2), by[1] + .125, mz), M.RY(s * -.12))); b.mat([1, 1, 1], .95); b.c = [.09, .09, .1]; b.ball(0, 0, .02, .115, .07, .085, 14); b.mat('#cfd8de', 1.5); b.box(0, 0, -.056, .17, .09, .01); b.at();
      const hz = car.win.p + .12, hy = K(hz)[2] - .1; b.mat(dk, .8); b.box(s * (bodyX(car, hz, hy) + .006), hy, hz, .022, .026, .17);
    });
    const ex = car.exs ? car.exs : car.id === 'centella' ? [[-.13, .6], [.13, .6]] : car.id === 'coyote' ? [[-.62, .33], [-.5, .33], [.5, .33], [.62, .33]] : [[-.56, .33], [.56, .33]]; car.ex = ex.map(e => [e[0], e[1], zr - .08]);
    for (const e of ex) { b.mat('#c9ccd2', 1.4); b.at(M.T(e[0], e[1], zr + .12)); b.lathe([[.052, .1], [.056, -.14], [.05, -.165], [.043, -.15], [.04, .05]], 14, 'z'); b.mat('#050505', 0); b.lathe([[0, -.02], [.043, -.02]], 14, 'z'); b.at(); }
    if (car.wing) {
      const [z, y, w, ch, bw] = car.wing; b.mat(dk, .7); if (car.id === 'colibri') { wingFoil(b, w, y, z, .4, .045, -.12); both(s => b.box(s * w, y - .05, z - .02, .025, .2, .44)); wingFoil(b, w * .96, y - .09, z - .15, .16, .025, -.3); }
      else { wingFoil(b, w + .08, y, z, .36, .05, -.12); both(s => { b.box(s * (w + .08), y - .02, z, .02, .19, .42); b.at(M.chain(M.T(s * .52, y - .17, z + .06), M.RX(.3))); b.box(0, 0, 0, .026, .36, .12); b.at(); }); }
    }
    if (car.lip) { b.mat(dk, .8); wingFoil(b, car.lip[2], car.lip[1] + .045, car.lip[0] + .06, .24, .045, -.35); b.mat('#d7dade', 1.4); // cromo de parachoques
      [zf, zr].forEach((z, i) => { const s = i ? -1 : 1; b.tube([-1, -.93, -.6, 0, .6, .93, 1].map(t => [t * .97, i ? .56 : .42, z + s * (.05 - Math.abs(t) ** 4 * .16)]), .048, 8, 20); });
      b.mat(dk, .6); b.box(0, 1.0, 1.22, .5, .1, .62, .82); b.mat('#050506', 0); b.box(0, 1.0, 1.52, .4, .05, .03); // toma de aire del cofre
      b.mat('#c9ccd2', 1.3); both(s => b.tube([[s * .95, .3, .75], [s * 1.0, .24, .3], [s * 1.0, .24, -.6], [s * .97, .28, -.85]], .042, 8, 12)); }
    if (car.id === 'centella') { b.mat(dk, .4); for (let i = 0; i < 5; i++) { const z = -1.05 - i * .16, c = profile(car.cab)(z); b.box(0, c[2] + .012, z, .72 - i * .05, .018, .07); }
      both(s => { b.mat('#08080a', .1); b.at(M.chain(M.T(s * (bodyX(car, -.72, .6) + .004), .6, -.72), M.RY(s * .1))); b.grid(5, 9, (r, c) => [s * .012 * Math.sin(c / 8 * 3.14), (r / 4 - .5) * .3 * (1 - c / 8 * .25), (c / 8 - .5) * .36]); b.mat(dk, .8); for (let i = 0; i < 3; i++) b.box(s * .02, -.09 + i * .09, 0, .02, .02, .3); b.at(); }); }
    if (car.id === 'colibri') { // faros de rally, toma de techo, faldillas
      b.mat(dk, .5); b.tube([[-.5, .78, 1.98], [-.45, .86, 2.05], [.45, .86, 2.05], [.5, .78, 1.98]], .02, 6); for (const x of [-.42, -.14, .14, .42]) { b.at(M.T(x, .90, 2.03)); b.mat('#1b1c20', .6); b.lathe([[0, -.09], [.07, -.07], [.115, 0], [.12, .04], [.108, .045]], 16, 'z'); b.mat('#fff3cf', 1, .7); b.lathe([[0, .055], [.06, .05], [.107, .04]], 16, 'z'); b.at(); }
      b.mat(dk, .6); b.box(0, 1.6, .02, .34, .1, .42, .75); b.mat('#050506', 0); b.box(0, 1.6, .22, .27, .06, .03);
      b.mat('#c3202a', .15); both(s => { b.box(s * .84, .28, -1.7, .3, .26, .015); b.box(s * .84, .28, .8, .3, .24, .015); }); b.mat(dk, .3); b.tube([[.35, 1.55, -.9], [.35, 1.85, -1.05]], .006, 4); }
    extras(b, car, K, both, dk, zf, zr);
    b.mat(dk, .4); both(s => { const wz = car.win.a + .06, c = profile(car.cab)(wz - .18); b.tube([[s * .12, c[2] - .035, wz + .02], [s * .42, c[2] + .06, wz - .24]], .009, 5); }); // limpiaparabrisas
      }
  return G.mesh(b);
}
function extras(b, car, K, both, dk, zf, zr) { // piezas propias de cada coche nuevo
  const rib = (x, y, z, w, h, d, n, st) => { for (let i = 0; i < n; i++) b.box(x, y, z - i * st, w, h, d); }, cabAt = z => profile(car.cab)(z);
  const splitter = (y, w, d) => b.grid(2, 15, (r, c) => { const t = c / 14 * 2 - 1, z = zf + .06 - Math.abs(t) ** 2.6 * .5; return [t * w, y + r * .0, r ? z : z - d]; });
  if (car.id === 'toro') {
    b.mat(dk, .5); splitter(.09, 1.0, .5); b.at(M.chain(M.T(0, 1.12, zr + .1), M.RX(-.45))); b.mat(dk, .8); b.box(0, .06, 0, 1.78, .24, .02); b.at(); b.mat('#8d9096', 1.1); for (let i = -4; i <= 4; i++) b.tube([[i * .2, 1.03, zr + .28], [i * .2, 1.17, zr + .09]], .008, 4);
    b.mat(dk, .5); const r = cabAt(-.75); both(s => { b.at(M.chain(M.T(s * .3, r[2] + .012, -.75), M.RY(s * .25))); b.box(0, 0, 0, .3, .018, .26); b.at(); }); // aletas de techo
    b.mat('#e8e6dc', .2); { const c = cabAt(-.1); for (let i = 0; i < 7; i++) { const t = i / 6; b.tube([[(.80 - .05 * 0) + .012, c[1] + .05, .32 - t * .74], [.67, c[2] - .1, .2 - t * .6]], .009, 4); } for (let j = 0; j < 4; j++) { const t = j / 3; b.tube([[lerp(.815, .675, t), lerp(c[1] + .05, c[2] - .1, t), .34 - t * .12], [lerp(.815, .675, t), lerp(c[1] + .05, c[2] - .1, t), -.42 + t * .02]], .009, 4); } } // red de ventana
    b.mat('#c9ccd2', 1.2); both(s => { for (const z of [-.18, -.32]) { b.at(M.T(s * 1.0, .2, z)); b.lathe([[.045, -s * .1], [.05, s * .04], [.04, s * .035], [.038, -s * .05]], 12, 'x'); } b.at(); }); b.mat(dk, .5); for (const x of [-.28, 0, .28]) b.tube([[x, .985, .82], [x * .92, 1.22, .3]], .012, 5);
    b.mat('#c9ccd2', 1.2); both(s => { for (const z of [2.0, -2.2]) { b.at(M.T(s * .5, (z > 0 ? .80 : 1.055), z)); b.lathe([[0, .02], [.028, .018], [.03, 0]], 10); } b.at(); });
  }
  if (car.id === 'halcon') {
    b.mat(dk, .5); splitter(.1, 1.06, .55); both(s => { for (const [y, z] of [[.42, 2.02], [.56, 1.9]]) { b.at(M.chain(M.T(s * 1.0, y, z), M.RX(-.35), M.RZ(s * .1))); b.box(0, 0, 0, .2, .014, .3); b.at(); } b.box(s * 1.07, .2, 1.96, .015, .17, .2); });
    b.mat(dk, .8); wingFoil(b, .98, 1.42, -2.2, .44, .05, -.12); wingFoil(b, .97, 1.5, -2.44, .13, .025, -.5); both(s => { b.box(s * .99, 1.38, -2.24, .018, .32, .6); b.tube([[s * .4, .9, -1.72], [s * .4, 1.36, -1.82], [s * .4, 1.56, -2.0], [s * .4, 1.47, -2.2]], .024, 6, 14); });
    both(s => { b.mat('#060607', .1); for (let i = 0; i < 5; i++) { b.at(M.chain(M.T(s * .84, K(1.42 - i * .09)[2] - .008, 1.6 - i * .1), M.RX(.4))); b.box(0, 0, 0, .24, .012, .07); } b.at(); b.mat(dk, .5); b.box(s * 1.0, .17, .05, .16, .03, 1.75); });
    b.mat(dk, .6); b.box(0, .93, 1.35, .64, .05, .5, .8); b.mat('#050506', 0); b.box(0, .95, 1.12, .5, .035, .04); b.mat('#e8242b', .4); b.tube([[.42, .56, zf - .16], [.42, .5, zf - .02], [.36, .5, zf - .02]], .015, 6);
  }
  if (car.id === 'ronin') {
    b.mat(dk, .7); wingFoil(b, .86, 1.36, -2.06, .34, .045, -.14); both(s => { b.box(s * .87, 1.32, -2.08, .02, .2, .42); b.at(M.chain(M.T(s * .55, 1.14, -2.0), M.RX(.22))); b.box(0, 0, 0, .03, .42, .16, .8); b.at(); }); b.mat(dk, .5); splitter(.15, .95, .4);
    b.mat('#8f949c', 1.1); for (let i = 0; i < 7; i++) b.box(0, .245 + i * .018, zf - .1, 1.0, .006, .03); // intercooler
    b.mat('#c9ccd2', 1.3); b.at(M.T(.52, .31, zr + .1)); b.lathe([[.085, .16], [.09, -.2], [.1, -.24], [.082, -.22], [.075, .05]], 16, 'z'); b.at(); b.mat(dk, .5); both(s => { b.box(s * .95, .2, .05, .1, .05, 1.8); });
    b.mat('#060607', .1); both(s => { b.at(M.chain(M.T(s * .36, K(1.35)[3] + .035, 1.32), M.RY(s * -.12), M.RX(.1))); b.box(0, 0, 0, .3, .03, .34, .85); b.at(); });
  }
  if (car.id === 'baron') {
    b.mat(dk, .8); wingFoil(b, .8, 1.09, zr + .12, .16, .035, -.35); b.mat('#d7dade', 1.4); const c = z => cabAt(z); both(s => b.tube([.8, .5, .1, -.4, -.9, -1.3].map(z => [s * (c(z)[0] + .012), c(z)[1] + .02, z]), .01, 5, 24)); both(s => { b.mat(dk, .8); b.box(s * (bodyX(car, -.82, .88) + .006), .88, -.82, .022, .026, .17); b.mat(dk, .5); b.box(s * .97, .2, .03, .06, .04, 1.9); }); b.mat(dk, .5); splitter(.17, .94, .3); b.at(M.chain(M.T(0, 1.4, -.85), M.RX(.3))); b.box(0, .03, 0, .05, .1, .2, .3); b.at();
  }
  if (car.id === 'voltio') { b.mat(dk, .8); wingFoil(b, .78, 1.04, zr + .1, .14, .03, -.3); b.mat('#19d8ff', .3, 1.0); both(s => b.tube([[s * .945, .2, 1.0], [s * .955, .19, 0], [s * .955, .19, -.95]], .012, 5, 12)); b.mat(dk, .5); splitter(.15, .92, .3); }
  if (car.id === 'quimera') {
    b.mat(dk, .6); splitter(.09, 1.05, .5); both(s => { b.mat('#08080a', .1); b.at(M.chain(M.T(s * (bodyX(car, -.72, .6) + .012), .58, -.74), M.RY(s * .2))); b.grid(7, 9, (r, c) => { const t = c / 8; return [s * (-.05 + .04 * Math.sin(t * 3.14)), (r / 6 - .5) * .46 * (1 - t * .1), (t - .5) * .42]; }); b.mat(dk, .8); b.tube([[s * .03, -.25, .2], [s * .06, 0, .27], [s * .03, .25, .14]], .02, 6, 10); b.box(s * .02, 0, 0, .02, .02, .4); b.at(); b.mat(dk, .7); b.tube([[s * .96, .16, .95], [s * 1.02, .14, 0], [s * 1.06, .2, -.85]], .035, 7, 12); });
    b.mat(dk, .5); b.box(0, 1.17, -.42, .3, .1, .5, .6); b.mat('#050506', 0); b.box(0, 1.17, -.165, .22, .06, .02); b.mat(dk, .8); b.grid(5, 3, (r, c) => { const t = r / 4; return [(c - 1) * .012, lerp(cabAt(-.7)[2], c === 1 ? 1.2 : cabAt(-.7 - t)[2], t * .0 + (c === 1 ? 1 : 0) * Math.sin(t * 1.4)), -.7 - t]; });
    b.mat('#d8a93a', 1.2); for (let i = 0; i < 6; i++) { const z = -1.0 - i * .1, c = cabAt(z); b.box(0, c[2] + .01, z, .5 - i * .04, .012, .035); }
  }
}
function buildPuro(b, car) { // monoplaza de los 60
  const dk = '#1b1c20', ch = '#cfd3d9', both = f => { f(1); f(-1); }; 
  b.mat('#070708', .1); b.at(M.T(0, .4, 2.165)); b.lathe([[0, 0], [.075, 0], [.095, -.03]], 16, 'z'); b.at(); b.mat(ch, 1.2); b.at(M.T(0, .4, 2.15)); b.lathe([[.085, .01], [.1, .015], [.105, -.03]], 18, 'z'); b.at();
  // motor V8, caja y trompetas
  b.mat('#8b8f96', .9); b.box(0, .4, -1.0, .34, .34, .62); b.box(0, .36, -1.5, .26, .28, .42, .8); both(s => { b.at(M.chain(M.T(s * .2, .56, -1.0), M.RZ(s * -.7))); b.mat('#3a3c42', .7); b.box(0, 0, 0, .17, .2, .62); b.mat('#c9282d', .8); b.box(0, .12, 0, .13, .05, .58); b.at(); for (let i = 0; i < 4; i++) { const z = -.76 - i * .16; b.mat(ch, 1.3); b.at(M.chain(M.T(s * .09, .66, z), M.RZ(s * -.1))); b.lathe([[.034, 0], [.036, .13], [.045, .18], [.062, .2], [.056, .2], [.034, .16]], 12); b.at(); b.mat('#d9d2bd', .5); b.tube([[s * .3, .5, z], [s * .42, .44, z - .1], [s * .4, .4, -1.45], [s * .3, .4, -1.75]], .026, 6, 12); } b.mat('#e9e4d2', .5); b.tube([[s * .3, .4, -1.7], [s * .27, .42, -2.0], [s * .25, .44, -2.28]], t => .045 + t * .012, 10, 10); b.mat('#050505', 0); b.at(M.T(s * .25, .44, -2.275)); b.lathe([[0, 0], [.05, 0]], 12, 'z'); b.at(); });
  car.ex = [[-.25, .44, -2.28], [.25, .44, -2.28]]; b.mat(dk, .4); for (let i = 0; i < 5; i++) b.tube([[.07 - i * .03, .72, -.72 - i * .14], [.16, .78, -.95], [.1, .58, -1.35]], .008, 4, 8); b.mat('#b08a3a', .9); b.ball(0, .56, -1.45, .06, .08, .06, 10); b.mat('#3a3c42', .6); for (let i = 0; i < 5; i++) b.box(0, .36, -1.36 - i * .07, .29, .24, .014);
  // piloto, parabrisas, arco y volante
  b.mat('#0a0a0b', .1); b.at(M.T(0, .74, -.1)); b.grid(4, 22, (r, c) => { const a = c / 22 * 6.283, k = [0, .8, 1, 1.05][r]; return [Math.cos(a) * .26 * k, [-.12, -.1, 0, .02][r], Math.sin(a) * .38 * k]; }, true); b.at(); b.mat('#5a3320', .4); b.tube(Array.from({ length: 25 }, (_, i) => { const a = i / 24 * 6.283; return [Math.cos(a) * .275, .765, -.1 + Math.sin(a) * .4]; }), .02, 7);
  b.mat('#e9ebee', .1); b.ball(0, .76, -.24, .24, .17, .16, 14); both(s => { b.mat('#e9ebee', .1); b.tube([[s * .2, .82, -.2], [s * .24, .76, 0], [s * .12, .8, .13]], .05, 7, 8); b.mat('#5a3320', .3); b.ball(s * .11, .81, .14, .045, .045, .045, 8); }); b.mat('#c98f66', .1); b.ball(0, .98, -.2, .1, .12, .11, 14);
  b.mat('#1d4fae', .95); b.grid(7, 20, (r, c) => { const a = r / 6 * 1.62, t = c / 19 * 6.283; return [Math.sin(a) * Math.cos(t) * .135, 1.0 + Math.cos(a) * .145, -.21 + Math.sin(a) * Math.sin(t) * .15]; }); b.mat('#f4f2ea', .9); b.tube([[0, 1.01, -.06], [0, 1.13, -.13], [0, 1.15, -.24], [0, 1.05, -.355]], .016, 6, 14); b.mat('#15161a', 1.1); both(s => b.ball(s * .045, .985, -.1, .042, .034, .022, 10)); b.mat('#5a3320', .3); b.tube([[-.11, .985, -.18], [0, .99, -.095], [.11, .985, -.18]], .01, 5, 10);
  b.mat('#4a2c1c', .5); b.tube(Array.from({ length: 21 }, (_, i) => { const a = i / 20 * 6.283; return [Math.cos(a) * .15, .8 + Math.sin(a) * .12, .17 - Math.sin(a) * .05]; }), .012, 6); b.mat([.55, .68, .72], 1.1); b.grid(5, 15, (r, c) => { const a = lerp(-1.3, 1.3, c / 14), t = r / 4; return [Math.sin(a) * (.3 - t * .06), .74 + t * .16 * Math.cos(a * .6), .02 + Math.cos(a) * (.36 - t * .12)]; }); b.mat(ch, 1.3); b.tube([[-.22, .7, -.5], [-.21, .98, -.52], [0, 1.1, -.53], [.21, .98, -.52], [.22, .7, -.5]], .02, 7, 18);
  // suspensión, espejos
  both(s => { b.mat(ch, 1.0); for (const [z, a, d, x] of [[1.3, 1.08, 1.5, .27], [-1.25, -.75, -1.55, .2]]) for (const q of [a, d]) { b.tube([[s * x, .5, q], [s * .7, .47, z]], .013, 6); b.tube([[s * x, .25, q], [s * .7, .23, z]], .013, 6); } for (const z of [1.3, -1.25]) { b.mat('#c9282d', .5); b.tube(Array.from({ length: 40 }, (_, i) => { const t = i / 39, a = t * 40; return [s * lerp(.42, .62, t) + Math.cos(a) * .012, lerp(.62, .3, t) + Math.cos(a) * .02, z + Math.sin(a) * .036]; }), .007, 4); b.mat(dk, .6); b.tube([[s * .38, .68, z], [s * .65, .25, z]], .016, 6); } b.mat(ch, 1.3); b.tube([[s * .3, .66, .5], [s * .42, .78, .48]], .008, 5); b.at(M.T(s * .44, .81, .48)); b.lathe([[0, .04], [.04, .03], [.055, -.02], [0, -.02]], 14, 'z'); b.at(); });
}
function buildDoorsIn(car) { // interior visible con las puertas abiertas
  const b = new MB(); b.mat('#0d0e11', .1); b.box(0, .2, .1, 1.72, .06, 1.7); b.box(0, .42, -.62, 1.6, .5, .08); b.box(0, .5, .95, 1.5, .34, .12); for (const s of [1, -1]) { b.mat('#a51d22', .25); b.at(M.T(s * .4, .3, -.1)); b.box(0, 0, 0, .44, .16, .52, .9); b.at(M.chain(M.T(s * .4, .55, -.42), M.RX(-.28))); b.box(0, .06, 0, .42, .58, .14, .75); b.box(0, .41, 0, .22, .13, .11, .8); b.mat('#17181c', .3); for (const q of [-.2, .2]) b.box(q, .02, .07, .07, .44, .1); b.at(); } b.mat('#1c1d22', .4); b.box(0, .4, .1, .2, .22, 1.1); b.box(0, .66, .74, 1.4, .14, .34); b.mat('#19d8ff', .2, .8); b.box(0, .66, .565, .28, .1, .01); b.box(.4, .72, .56, .26, .07, .01); b.mat('#26272b', .5); b.tube(Array.from({ length: 21 }, (_, i) => { const a = i / 20 * 6.283; return [.4 + Math.cos(a) * .15, .62 + Math.sin(a) * .13, .44 - Math.sin(a) * .04]; }), .015, 6); return G.mesh(b);
}
function buildActive() { const b = new MB(), dk = '#141518'; b.mat(dk, .8); wingFoil(b, .9, .97, -2.0, .36, .04, -.05); for (const s of [1, -1]) { b.box(s * .9, .96, -2.0, .02, .09, .4); b.mat('#c9ccd2', 1.2); b.tube([[s * .45, .55, -1.98], [s * .45, .96, -2.0]], .022, 7); b.mat(dk, .8); } return G.mesh(b); }
function buildFormula(b, car) {
  const dk = '#141518', both = f => { f(1); f(-1); };
  // pontones
  both(s => { const f = profile([[-1.35, .16, .1, .30], [-.9, .26, .1, .46], [-.3, .34, .09, .60], [.25, .34, .1, .62], [.45, .30, .16, .58]]), rows = []; for (let r = 0; r <= 22; r++) { const z = lerp(-1.35, .45, r / 22), [w, y0, y1] = f(z), row = []; for (let c = 0; c <= 18; c++) { const a = c / 18 * Math.PI * 2 - Math.PI / 2, sx = Math.cos(a), sy = Math.sin(a), e = .55; row.push([s * (.5 + Math.sign(sx) * Math.abs(sx) ** e * w * .92), (y0 + y1) / 2 + Math.sign(sy) * Math.abs(sy) ** e * (y1 - y0) / 2, z]); } rows.push(row); } shell(b, car, rows, false); b.mat('#050506', 0); b.quad([s * .3, .22, .453], [s * .72, .22, .453], [s * .72, .5, .453], [s * .3, .5, .453]); b.mat(dk, .5); b.box(s * .51, .36, .456, .42, .015, .01); });
  b.mat(dk, .3); b.box(0, .07, -.3, 1.45, .03, 3.0);
  // alerón delantero de tres planos
  b.mat(dk, .8); [[.13, 2.4, .3, -.05], [.2, 2.22, .2, -.3], [.27, 2.1, .16, -.5]].forEach(([y, z, c, a], i) => { b.mat(i === 1 ? [.92, .92, .9] : dk, .85); wingFoil(b, .98, y, z, c, .03, a); }); both(s => { b.mat(dk, .8); b.box(s * .98, .2, 2.26, .02, .24, .52); b.box(s * .2, .27, 2.3, .02, .16, .2); });
  // alerón trasero
  b.mat(dk, .8); wingFoil(b, .68, .93, -2.22, .34, .045, -.2); wingFoil(b, .68, 1.06, -2.36, .2, .03, -.65); wingFoil(b, .5, .5, -2.25, .2, .03, -.3); both(s => { b.mat(dk, .8); b.box(s * .69, .82, -2.26, .022, .62, .52); }); b.tube([[0, .45, -2.0], [0, .9, -2.2]], .035, 7);
  b.mat('#ff2a1a', .6, 1.2); b.box(0, .36, -2.13, .1, .13, .03);
  // toma sobre la cabeza y cubierta motor
  const rows = []; for (let r = 0; r <= 14; r++) { const t = r / 14, z = lerp(-.42, -1.75, t), w = lerp(.155, .035, t), y1 = lerp(1.13, .62, t ** 1.4), y0 = .6 - t * .12, row = []; for (let c = 0; c <= 16; c++) { const a = c / 16 * Math.PI * 2; row.push([Math.sin(a) * w * (Math.cos(a) < 0 ? 1.7 : 1), lerp((y0 + y1) / 2, 0, 0) - Math.cos(a) * -(y1 - y0) / 2, z]); } rows.push(row); } shell(b, car, rows, false);
  b.mat('#050506', 0); b.at(M.T(0, .99, -.415)); b.lathe([[0, 0], [.105, 0]], 16, 'z'); b.at();
  // cabina, piloto y halo
  b.mat('#08080a', .05); b.at(M.T(0, .69, .1)); b.grid(4, 22, (r, c) => { const a = c / 22 * Math.PI * 2, k = [0, .8, 1, 1.06][r]; return [Math.cos(a) * .25 * k, [-.1, -.1, .0, .03][r], Math.sin(a) * .42 * k]; }, true); b.at();
  b.mat(dk, .4); b.tube(Array.from({ length: 25 }, (_, i) => { const a = i / 24 * Math.PI * 2; return [Math.cos(a) * .27, .72, .1 + Math.sin(a) * .45]; }), .024, 7);
  b.mat('#22262e', .1); b.ball(0, .66, -.1, .23, .14, .17, 14); b.mat('#f4f2ea', .95); b.ball(0, .885, -.04, .135, .15, .165, 20); b.mat('#e01f26', .95); b.tube([[0, .9, .128], [0, 1.025, .02], [0, 1.03, -.1], [0, .93, -.205]], .018, 6, 14); b.mat('#0a0b10', 1.2); b.grid(5, 11, (r, c) => { const a = lerp(-1.25, 1.25, c / 10), e = lerp(-.12, .34, r / 4); return [Math.sin(a) * Math.cos(e) * .141, .885 + Math.sin(e) * .155, -.04 + Math.cos(a) * Math.cos(e) * .172]; });
  b.mat('#1a1b1f', .7); b.tube([[-.3, .74, -.42], [-.31, .97, -.3], [-.27, 1.0, .1], [-.13, .99, .42], [0, .98, .5], [.13, .99, .42], [.27, 1.0, .1], [.31, .97, -.3], [.3, .74, -.42]], .032, 8, 34); b.tube([[0, .98, .5], [0, .66, .72]], .024, 7);
  // suspensión y espejos
  b.mat('#26272b', .5); both(s => { for (const [z, zz, x] of [[1.62, 1.35, .22], [1.62, 1.85, .2], [-1.5, -1.2, .26], [-1.5, -1.8, .18]]) { b.tube([[s * x, .42, zz], [s * .74, .43, z]], .016, 6); b.tube([[s * x, .24, zz], [s * .74, .26, z]], .016, 6); } b.tube([[s * .2, .5, 1.6], [s * .72, .28, 1.62]], .013, 5); b.tube([[s * .4, .68, .55], [s * .56, .76, .56]], .01, 5); b.mat(dk, .8); b.ball(s * .62, .77, .56, .09, .045, .05, 12); b.mat('#26272b', .5); });
  car.ex = [[0, .47, -2.12]]; b.mat('#c9ccd2', 1.3); b.at(M.T(0, .5, -2.02)); b.lathe([[.05, .1], [.055, -.1], [.045, -.09]], 12, 'z'); b.at();
}
function buildWheel(car, rear) { // x+ es la cara exterior
  const b = new MB(), R = car.wr[rear], W = car.ww[rear] / 2, r0 = car.open ? R * .66 : R * .73, [c1, c2] = RIMC[car.rim];
  b.mat('#16171a', .12); b.lathe([[r0, -W * .9], [R * .86, -W], [R * .97, -W * .88], [R, -W * .6], [R, -W * .16], [R * .975, -W * .13], [R * .975, W * .13 - .01], [R, W * .16], [R, W * .6], [R * .97, W * .88], [R * .86, W], [r0, W * .9]], 30, 'x');
  b.mat(car.open ? '#ffcc1f' : car.rim === 1 ? '#f1efe6' : '#55575e', .1); b.lathe([[R * .80, W * .985], [R * (car.open || car.rim === 1 ? .845 : .815), W * 1.005]], 30, 'x');
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; b.at(M.RX(a)); b.mat('#0b0b0d', 0); for (const s of [-1, 1]) b.box(s * W * .66, R * .996, 0, W * .4, .008, .016); } b.at();
  b.mat(c1, 1.25); b.lathe([[r0 * .9, -W * .8], [r0 * .92, W * .5], [r0 * .97, W * .86], [r0 * 1.02, W * .97], [r0 * 1.02, W * .8]], 30, 'x');
  b.mat('#6d7076', 1.1); b.lathe([[r0 * .3, W * .02], [r0 * .8, W * .02], [r0 * .8, -W * .1], [r0 * .3, -W * .1]], 24, 'x'); b.mat('#0a0a0c', 0); b.lathe([[0, -W * .5], [r0 * .92, -W * .5]], 18, 'x');
  const n = [5, 5, 8, 7, 0, 16, 6, 10, 0, 9][car.rim], sx = W * .62;
  if (car.rim === 4) { b.mat(c1, .8); b.lathe([[r0 * .97, W * .5], [r0 * .8, W * .28], [r0 * .45, W * .5], [.05, W * .52]], 30, 'x'); for (let i = 0; i < 10; i++) { b.at(M.chain(M.RX(i * .6283), M.T(W * .36, r0 * .66, 0))); b.mat('#0a0a0c', 0); b.lathe([[0, .012], [.026, .012], [.03, 0]], 10, 'x'); } }
  if (car.rim === 8) { b.mat(c1, .9); b.lathe([[r0 * .98, W * .8], [r0 * .7, W * .98], [r0 * .2, W * 1.0], [0, W * 1.0]], 34, 'x'); for (let i = 0; i < 5; i++) { b.at(M.RX(i * 1.2566)); b.mat('#121317', .7); b.grid(2, 7, (r, c) => { const a = (c / 6 - .5) * .62, R = r ? r0 * .9 : r0 * .5; return [W * (r ? .9 : 1.0) + .006, Math.cos(a) * R, Math.sin(a) * R]; }); } b.mat('#19d8ff', .4, .8); b.at(); b.lathe([[r0 * .16, W * 1.03], [r0 * .2, W * 1.03]], 20, 'x'); }
  for (let i = 0; i < n; i++) {
    const a = i / n * 6.283; b.mat(car.rim === 1 ? c1 : car.rim === 3 ? c2 : c1, 1.2);
    for (const o of car.rim === 0 ? [-.13, .13] : car.rim === 2 ? [0] : car.rim === 1 ? [0] : [0]) { b.at(M.RX(a + o)); const w0 = [.05, .11, .05, .05, 0, .012, .085, .045, 0, .05][car.rim], w1 = [.032, .075, .035, .032, 0, .012, .06, .026, 0, .07][car.rim]; b.grid(5, 6, (r, c) => { const t = r / 4, y = lerp(.03, r0 * .97, t), w = lerp(w0, w1, t) * .5, q = [[-1, -.5], [-.7, 1], [.7, 1], [1, -.5], [0, -.8], [-1, -.5]][c]; return [sx + (t * t * W * .22) + q[1] * .018 - .02, y, q[0] * w]; }); }
    b.at(M.RX(a + .35)); b.mat('#8d9096', 1.2); b.at(M.chain(M.RX(a + .35), M.T(sx + .012, .055, 0))); b.lathe([[0, .02], [.009, .018], [.011, 0]], 6, 'x');
  }
  b.at(); b.mat(c2, 1.1); b.lathe([[0, sx + .035], [.035, sx + .032], [.045, sx + .01], [.085, sx]], 16, 'x'); return G.mesh(b);
}
function buildCaliper(car) { const b = new MB(), r0 = car.wr[0] * .7; b.mat('#d8232a', .8); b.grid(7, 5, (r, c) => { const a = lerp(-.45, .45, r / 6), q = [[.62, -.01], [.62, .05], [.86, .05], [.86, -.01], [.62, -.01]][c]; return [q[1], Math.sin(a) * r0 * q[0], Math.cos(a) * r0 * q[0] * 1.0]; }); return G.mesh(b); }

// ---- Pintura
const LIV = ['Liso', 'Franjas', 'Rayo', 'Bicolor', 'Damero'];
function paintCar(car, o, tex, scale = 1) {
  const cv = [0, 1].map(() => { const c = document.createElement('canvas'); c.width = AT.w * scale; c.height = AT.h * scale; return c; }), X = cv.map(c => c.getContext('2d')), L = car.len + .1, S = 1024 / L * scale, W = L * 448 / 1024, FS = 512 / W * scale, FY = 190 / 1.75 * scale;
  const both = (col, mat, f) => { X[0].fillStyle = X[0].strokeStyle = col; X[1].fillStyle = X[1].strokeStyle = mat; X.forEach(f); };
  const PM = 'rgb(255,0,0)', GL = 'rgb(255,0,0)', MT = 'rgb(70,0,0)', LT = 'rgb(255,150,0)', BK = 'rgb(200,0,255)';
  const poly = (x, p) => { x.beginPath(); p.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); }, A = o.a, B = o.b, w = car.win || {}, K = profile(car.body), CF = car.cab && profile(car.cab), zf = car.body[car.body.length - 1][0], zr = car.body[0][0], F = 'italic 900 1px "Barlow Condensed","Arial Narrow",sans-serif';
  const line = (x, p, lw) => { x.lineWidth = lw; x.lineJoin = 'round'; x.beginPath(); p.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.stroke(); };
  both(A, PM, x => { x.setTransform(1, 0, 0, 1, 0, 0); x.fillRect(0, 0, AT.w * scale, AT.h * scale); });
  const round = (x, a, b, c, d, r) => { x.beginPath(); x.roundRect(a, b, c, d, r); };
  // LATERALES (z, y en metros)
  for (const side of [0, 1]) {
    X.forEach(x => { x.setTransform(1, 0, 0, 1, 0, 0); x.save(); x.beginPath(); x.rect(0, side * 320 * scale, 1024 * scale, 320 * scale); x.clip(); x.setTransform(S, 0, 0, -S, 512 * scale, (side * 320 + 320) * scale); });
    if (o.l === 1) both(B, PM, x => { x.fillRect(-3, K(0)[1] + .1, 6, .07); x.fillRect(-3, K(0)[1] + .2, 6, .025); });
    if (o.l === 2) { both(B, PM, x => { poly(x, [[zr, .95], [zr, .5], [-.2, .42], [-.05, .56], [1.9, .3], [.35, .66], [.2, .53], [-1.1, .95]]); x.fill(); }); both('#ffffff', PM, x => line(x, [[zr, .45], [-.2, .38], [-.05, .52], [1.9, .26]], .025)); }
    if (o.l === 3) both(B, PM, x => { x.beginPath(); x.moveTo(-3, .1); x.lineTo(3, .1); x.lineTo(3, .3); x.bezierCurveTo(1, .55, 0, .48, -.8, .62); x.bezierCurveTo(-1.6, .8, -2, .8, -3, .8); x.fill(); });
    if (o.l === 4) for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) if ((i + j) & 1) both(B, PM, x => { x.globalAlpha = clamp(1.1 - i / 12, 0, 1); x.fillRect(zr + i * .16, .4 + j * .16, .16, .16); x.globalAlpha = 1; });
    if (!car.open) {
      // sombra inferior y juntas de puerta, cofre y salpicadera
      const p = w.p, d0 = car.wz[0] - car.ar - .1, d1 = car.id === 'colibri' || car.four ? p : car.id === 'coyote' ? p - .22 : p + .02, yb = K(0)[1] + .1, top = z => K(z)[2] + .02, J = 'rgba(8,8,10,.85)';
      both(J, 'rgba(60,0,0,.8)', x => { line(x, [[d0, top(d0)], [d0 + .03, yb + .25], [d0 - .1, yb], [d1 + .08, yb], [d1, yb + .16], [d1, top(d1)]], .013); if (car.id === 'colibri' || car.four) line(x, [[p - .03, yb], [-.95, yb], [-.8 - .1, .55], [-1.02, .8], [-1.05, 1.05]], .012); line(x, [[zf - .42, .2], [zf - .5, .46], [zf - .35, .7]], .011); line(x, [[zr + .42, .3], [zr + .38, .6], [zr + .18, .72]], .011); });
      both('rgba(255,255,255,.16)', 'rgba(255,0,0,0)', x => line(x, [[car.wz[0] - .5, .62], [0, .57], [car.wz[1] + .5, .66]], .02)); both('rgba(0,0,0,.22)', 'rgba(255,0,0,0)', x => line(x, [[car.wz[0] - .5, .595], [0, .54], [car.wz[1] + .5, .635]], .03));
      // calaveras y faros que envuelven
      both('#fff4d8', LT, x => { poly(x, [[zf - .02, K(zf - .1)[2] - .1], [zf - .42, K(zf - .42)[2] - .04], [zf - .3, K(zf - .3)[2] - .13]]); if (car.id !== 'coyote' && car.id !== 'voltio') x.fill(); }); both('#b3101a', BK, x => { round(x, zr - .1, K(zr + .1)[2] - .24, .26, .11, .03); x.fill(); });
      // ventanas laterales
      const gz = z => { const c = CF(z), h = c[2] - c[1]; return [c[1] + .035, c[1] + h * .845]; }, zs = [], n = 26; for (let i = 0; i <= n; i++) zs.push(lerp(w.a - .16, w.c, i / n));
      const P = zs.map(z => [z, gz(z)[0]]).concat(zs.slice().reverse().map(z => [z, Math.max(gz(z)[1], gz(z)[0])])); both('#0b0c0f', MT, x => { x.lineWidth = .05; poly(x, P); x.fill(); x.stroke(); }); both('#1a2229', GL, x => { poly(x, P); x.fill(); });
      both('rgba(150,180,195,.25)', 'rgba(255,0,0,0)', x => { x.save(); poly(x, P); x.clip(); poly(x, [[.35, .8], [.12, .8], [-.2, 1.6], [.03, 1.6]]); x.fill(); poly(x, [[.05, .8], [-.02, .8], [-.34, 1.6], [-.27, 1.6]]); x.fill(); x.restore(); });
      both('#0b0c0f', MT, x => { for (const q of [w.p, w.p2]) if (q) { const g = gz(q); line(x, [[q, g[0] - .02], [q - .06, g[1] + .02]], .07); } });
      if (car.id !== 'coyote') both('#101114', MT, x => x.fillRect(-3, 0, 6, K(0)[1] + .055));
      // número
      const ny = lerp(K(-.1)[1], K(-.1)[2], .55), nz = car.id === 'centella' ? .28 : .18; both('#f7f5ee', PM, x => { x.beginPath(); x.ellipse(nz, ny, .24, .24, 0, 0, 7); x.fill(); }); both('#141518', PM, x => { x.lineWidth = .014; x.beginPath(); x.ellipse(nz, ny, .222, .222, 0, 0, 7); x.stroke(); x.save(); x.translate(nz, ny - .125); x.scale(side ? .34 : -.34, -.34); x.font = F; x.textAlign = 'center'; x.fillText(String(o.n), 0, 0, 1.15); x.restore(); });
      both('rgba(255,255,255,.92)', PM, x => { x.save(); x.translate(car.wz[1] + .98, K(-.6)[1] + .13); x.scale(side ? .078 : -.078, -.078); x.font = F; x.textAlign = 'center'; x.fillText(['TURBO CACTUS', 'LLANTAS VOLCÁN'][o.n % 2], 0, 0); x.restore(); });
    } else { both('#f7f5ee', PM, x => { x.save(); x.translate(-.45, .24); x.scale(side ? .4 : -.4, -.4); x.font = F; x.textAlign = 'center'; x.fillText(String(o.n), 0, 0); x.restore(); }); both(B, PM, x => { poly(x, [[2.5, .2], [1.2, .3], [.5, .26], [.5, .18]]); x.fill(); }); }
    X.forEach(x => x.restore());
  }
  // TECHO Y COFRE: u=z, v=-x
  X.forEach(x => { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.beginPath(); x.rect(0, 640 * scale, 1024 * scale, 448 * scale); x.clip(); x.setTransform(S, 0, 0, S, 512 * scale, 864 * scale); });
  if (o.l === 1) both(B, PM, x => { x.fillRect(-3, .07, 6, car.open ? .08 : .2); x.fillRect(-3, car.open ? -.15 : -.27, 6, car.open ? .08 : .2); }); if (o.l === 2) both(B, PM, x => { poly(x, [[3, .1], [.6, .5], [.7, .3], [-3, .9], [-3, -.9], [.7, -.3], [.6, -.5], [3, -.1]]); x.fill(); }); if (o.l === 3) both(B, PM, x => x.fillRect(car.open ? .6 : w.a - .1, -2, 3, 4)); if (o.l === 4) for (let i = 0; i < 9; i++) for (let j = -7; j < 7; j++) if ((i + j) & 1) both(B, PM, x => { x.globalAlpha = 1 - i / 10; x.fillRect(zr + i * .16, j * .16, .16, .16); x.globalAlpha = 1; });
  if (!car.open) {
    const J = 'rgba(8,8,10,.8)'; both(J, 'rgba(60,0,0,.8)', x => { const f = zf - .3; line(x, [[w.a + .06, -.72], [1.2, -.76], [f, -.55], [f + .06, 0], [f, .55], [1.2, .76], [w.a + .06, .72]], .013); line(x, [[zr + .05, -.7], [w.f - .02, -.66], [w.f - .02, .66], [zr + .05, .7]], .013); });
    both('rgba(0,0,0,.2)', 'rgba(255,0,0,0)', x => { for (const s of [-1, 1]) line(x, [[w.a + .1, s * .42], [zf - .35, s * .26]], .03); }); both('rgba(255,255,255,.14)', 'rgba(255,0,0,0)', x => { for (const s of [-1, 1]) line(x, [[w.a + .1, s * .45], [zf - .35, s * .29]], .02); });
    if (car.id !== 'coyote' && car.vents !== false) both('#0a0a0c', MT, x => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { x.save(); x.translate(1.3 - i * .1, s * .36); x.rotate(s * -.25); round(x, -.025, -.13, .05, .26, .02); x.fill(); x.restore(); } });
    both('#0b0c0f', MT, x => { poly(x, [[w.a + .04, -.72], [w.a + .1, 0], [w.a + .04, .72], [w.b, .6], [w.b + .03, 0], [w.b, -.6]]); x.fill(); poly(x, [[w.e, -.56], [w.f, -.58], [w.f, .58], [w.e, .56]]); x.fill(); });
    both('#1b242b', GL, x => { poly(x, [[w.a, -.66], [w.a + .05, 0], [w.a, .66], [w.b + .05, .55], [w.b + .08, 0], [w.b + .05, -.55]]); x.fill(); poly(x, [[w.e - .04, -.51], [w.f + .04, -.53], [w.f + .04, .53], [w.e - .04, .51]]); x.fill(); });
    both(B, MT, x => { x.save(); poly(x, [[w.b + .17, -.57], [w.b + .05, -.55], [w.b + .05, .55], [w.b + .17, .57]]); x.fill(); x.restore(); });
    both('#ff5a3a', MT, x => { if (car.id !== 'centella') for (let i = 1; i < 6; i++) line(x, [[lerp(w.e, w.f, i / 6), -.48], [lerp(w.e, w.f, i / 6), .48]], .005); });
    both('#fff4d8', LT, x => { if (car.id !== 'coyote' && !car.noTop) for (const s of [-1, 1]) { poly(x, [[zf - .14, s * .5], [zf - .2, s * .8], [zf - .62, s * .9], [zf - .42, s * .7]]); x.fill(); } });
    both('#0d0e12', GL, x => { if (car.id !== 'coyote' && !car.noTop) for (const s of [-1, 1]) for (const q of [.28, .42]) { x.beginPath(); x.ellipse(zf - q, s * (.62 + q * .3), .045, .045, 0, 0, 7); x.fill(); } });
    if (car.ev) both('#141b21', GL, x => { round(x, w.e - .02, -.5, w.b - w.e - .1, 1.0, .08); x.fill(); });
    const rz = (w.b + w.e) / 2 - .02, rs = car.big ? .85 : .5; both('#f7f5ee', PM, x => { x.save(); x.translate(rz, 0); x.rotate(-Math.PI / 2); x.scale(rs, rs); x.font = F; x.textAlign = 'center'; if (!car.ev) x.fillText(String(o.n), 0, .34, 1.4); x.restore(); });
  }
  X.forEach(x => x.restore());
  // FRENTE Y CALAVERAS: x, y en metros
  for (const back of [0, 1]) {
    X.forEach(x => { x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.beginPath(); x.rect(back * 512 * scale, 1088 * scale, 512 * scale, 192 * scale); x.clip(); x.setTransform(FS, 0, 0, -FY, (back * 512 + 256) * scale, 1279 * scale); });
    if (car.open) { X.forEach(x => x.restore()); continue; }
    const kz = back ? zr : zf, hy = K(kz)[3], cy = CF(back ? w.f : w.a)[1];
    if (o.l === 1) both(B, PM, x => { x.fillRect(.07, 0, .2, 2); x.fillRect(-.27, 0, .2, 2); }); if (o.l === 3 && !back) both(B, PM, x => x.fillRect(-2, 0, 4, 1));
    both('#0b0c0f', MT, x => { poly(x, [[-.76, cy + .03], [.76, cy + .03], [.58, 2], [-.58, 2]]); x.fill(); }); both('#1b242b', GL, x => { poly(x, [[-.7, cy + .09], [.7, cy + .09], [.55, car.hgt - .13], [-.55, car.hgt - .13]]); x.fill(); }); both(A, PM, x => x.fillRect(-1, car.hgt - .1, 2, 1));
    const mesh = (a, b, c, d) => { both('#08080a', MT, x => { round(x, a, b, c, d, .05); x.fill(); }); both('#2c2e34', MT, x => { x.save(); round(x, a, b, c, d, .05); x.clip(); for (let i = -30; i < 60; i++) { line(x, [[a + i * .045, b], [a + i * .045 + d, b + d]], .008); line(x, [[a + i * .045, b + d], [a + i * .045 + d, b]], .008); } x.restore(); }); };
    if (!back) {
      if (FACE[car.id]) FACE[car.id]({ both, poly, line, round, mesh, LT, MT, PM, GL, A, B, F, o }); else if (car.id === 'coyote') { mesh(-.84, .5, 1.68, .26); for (const s of [-1, 1]) for (const q of [.7, .46]) { both('#c9ccd2', PM, x => { x.beginPath(); x.arc(s * q, .63, .112, 0, 7); x.fill(); }); both('#fff4d8', LT, x => { x.beginPath(); x.arc(s * q, .63, .093, 0, 7); x.fill(); }); } both('#f09020', LT, x => { for (const s of [-1, 1]) { round(x, s * .7 - .1, .3, .2, .05, .02); x.fill(); } }); }
      else if (car.id === 'centella') { for (const s of [-1, 1]) mesh(s > 0 ? .3 : -.8, .2, .5, .16); mesh(-.24, .2, .48, .1); both('#fff4d8', LT, x => { for (const s of [-1, 1]) { poly(x, [[s * .46, .42], [s * .85, .5], [s * .88, .6], [s * .6, .48]]); x.fill(); } }); }
      else { mesh(-.5, .36, 1.0, .2); both('#fff4d8', LT, x => { for (const s of [-1, 1]) { poly(x, [[s * .46, .56], [s * .86, .58], [s * .9, .78], [s * .52, .68]]); x.fill(); } }); }
      both('#f7f5ee', PM, x => { x.save(); x.translate(0, hy - .07 - (car.id === 'coyote' ? .3 : 0)); x.scale(.09, -.09); x.font = F; x.textAlign = 'center';  x.restore(); });
    } else {
      both('#101114', MT, x => x.fillRect(-1.1, 0, 2.2, .44)); const ty = K(zr + .1)[2] - .2;
      if (REAR[car.id]) REAR[car.id]({ both, poly, line, round, mesh, BK, MT, PM, GL, A, B, F, o }, ty); else if (car.id === 'coyote') { both('#0c0d10', MT, x => { round(x, -.84, ty - .09, 1.68, .24, .03); x.fill(); }); both('#d4141f', BK, x => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { round(x, s * (.34 + i * .19) - .075, ty - .055, .15, .17, .02); x.fill(); } }); }
      else if (car.id === 'centella') { mesh(-.84, .5, 1.68, .27); both('#ff2a30', BK, x => { x.fillRect(-.82, ty + .02, 1.64, .035); for (const s of [-1, 1]) for (const q of [.72, .5]) { x.beginPath(); x.arc(s * q, ty - .04, .088, 0, 7); x.arc(s * q, ty - .04, .052, 0, 7, true); x.fill(); } }); }
      else for (const [c, m, g] of [['#0c0d10', MT, .035], ['#ff2a30', BK, 0]]) both(c, m, x => { x.lineWidth = g * 2 || .001; for (const s of [-1, 1]) { poly(x, [[s * .92, .58], [s * .66, .62], [s * .7, .74], [s * .74, .94], [s * .92, .92]]); x.fill(); if (g) x.stroke(); } });
      if (car.id !== 'toro') both('#f7f5ee', MT, x => { round(x, -.2, ty - .3 + (car.id === 'colibri' ? .1 : 0) - .02, .4, .13, .015); x.fill(); }); if (car.id !== 'toro') both('#141518', MT, x => { x.save(); x.translate(0, ty - .29 + (car.id === 'colibri' ? .1 : 0)); x.scale(.12, -.12); x.font = F; x.textAlign = 'center'; x.fillText('UC·' + String(o.n).padStart(3, '0'), 0, 0, 3); x.restore(); });
    }
    X.forEach(x => x.restore());
  }
  return [G.tex(cv[0], false, tex && tex[0]), G.tex(cv[1], false, tex && tex[1])];
}
const S2 = f => { f(1); f(-1); };
const FACE = { // frentes: x, y en metros
  toro(h) { h.mesh(-.72, .17, 1.44, .2); h.both('#0c0d10', h.MT, x => S2(s => { h.poly(x, [[s * .42, .46], [s * .86, .46], [s * .9, .6], [s * .5, .56]]); x.fill(); })); h.both('#fff4d8', 'rgb(255,60,0)', x => S2(s => { for (const q of [.58, .76]) { x.beginPath(); x.ellipse(s * q, .52, .062, .04, 0, 0, 7); x.fill(); } })); h.both('#f7f5ee', h.PM, x => { x.save(); x.translate(0, .42); x.scale(.13, -.13); x.font = h.F; x.textAlign = 'center'; x.fillText('TORO', 0, 0); x.restore(); }); },
  halcon(h) { h.mesh(-.5, .17, 1.0, .27); S2(s => h.mesh(s > 0 ? .58 : -.9, .18, .32, .2)); h.both('#fff4d8', h.LT, x => S2(s => { h.poly(x, [[s * .52, .46], [s * .86, .5], [s * .92, .62], [s * .6, .56]]); x.fill(); })); },
  ronin(h) { h.mesh(-.56, .22, 1.12, .17); S2(s => h.mesh(s > 0 ? .62 : -.84, .24, .22, .12)); h.both('#0c0d10', h.MT, x => { h.round(x, -.86, .45, 1.72, .12, .02); x.fill(); }); h.both('#fff4d8', h.LT, x => S2(s => { for (const q of [.5, .7]) { h.round(x, s * q - .085, .47, .17, .08, .015); x.fill(); } })); h.both('#f09020', h.LT, x => S2(s => { h.round(x, s * .73 - .06, .385, .12, .03, .01); x.fill(); })); },
  baron(h) { h.mesh(-.7, .24, 1.4, .1); const g = [[-.36, .4], [.36, .4], [.46, .54], [.36, .67], [-.36, .67], [-.46, .54]]; h.both('#0a0a0c', h.MT, x => { h.poly(x, g); x.fill(); }); h.both('#c9ccd2', h.PM, x => { for (let i = -7; i <= 7; i++) h.line(x, [[i * .055, .42 + Math.max(0, Math.abs(i) - 6) * .03], [i * .055, .655]], .012); h.line(x, g.concat([g[0]]), .025); }); h.both('#0c0d10', h.MT, x => S2(s => { h.poly(x, [[s * .5, .53], [s * .88, .57], [s * .9, .7], [s * .54, .66]]); x.fill(); })); h.both('#fff4d8', h.LT, x => S2(s => { for (const q of [.61, .76]) { h.round(x, s * q - .055, .57, .11, .07, .015); x.fill(); } h.line(x, [[s * .54, .65], [s * .88, .685]], .015); })); },
  voltio(h) { h.both('#0c0d10', h.MT, x => { h.round(x, -.6, .22, 1.2, .1, .04); x.fill(); h.round(x, -.88, .475, 1.76, .1, .04); x.fill(); }); h.both('#e8fbff', h.LT, x => { h.round(x, -.84, .52, 1.68, .025, .01); x.fill(); S2(s => { for (const q of [.6, .72]) { h.round(x, s * q - .045, .488, .09, .024, .006); x.fill(); } }); }); },
  quimera(h) { S2(s => h.mesh(s > 0 ? .26 : -.88, .14, .62, .2)); h.both('#0a0a0c', h.MT, x => { h.poly(x, [[-.22, .13], [.22, .13], [.1, .3], [-.1, .3]]); x.fill(); }); h.both('#fff4d8', h.LT, x => S2(s => { h.line(x, [[s * .5, .38], [s * .72, .43], [s * .9, .56]], .028); h.line(x, [[s * .72, .43], [s * .88, .4]], .022); })); }
};
const REAR = {
  toro(h, y) { h.both('#0c0d10', h.MT, x => S2(s => { h.poly(x, [[s * .4, y + .02], [s * .9, y + .04], [s * .92, y + .18], [s * .46, y + .15]]); x.fill(); })); h.both('#ff2a30', h.BK, x => S2(s => { for (const q of [.55, .75]) { h.round(x, s * q - .075, y + .055, .15, .075, .02); x.fill(); } })); h.both('#f7f5ee', h.PM, x => { x.save(); x.translate(0, .62); x.scale(.2, -.2); x.font = h.F; x.textAlign = 'center'; x.fillText('TORO', 0, 0); x.restore(); }); },
  halcon(h, y) { h.mesh(-.8, .46, 1.6, .16); h.both('#0c0d10', h.MT, x => S2(s => { h.round(x, s * .68 - .21, y - .03, .42, .15, .04); x.fill(); })); h.both('#ff2a30', h.BK, x => S2(s => h.line(x, [[s * .5, y + .09], [s * .86, y + .09], [s * .86, y], [s * .5, y]], .03))); },
  ronin(h, y) { h.both('#0c0d10', h.MT, x => { h.round(x, -.86, y - .05, 1.72, .19, .03); x.fill(); }); h.both('#ff2a30', h.BK, x => S2(s => { h.round(x, s * .66 - .17, y - .025, .34, .06, .015); x.fill(); h.round(x, s * .66 - .17, y + .055, .34, .06, .015); x.fill(); })); h.both('#f7f5ee', h.PM, x => { x.save(); x.translate(0, y + .0); x.scale(.11, -.11); x.font = h.F; x.textAlign = 'center'; x.fillText('RONIN', 0, 0); x.restore(); }); },
  baron(h, y) { h.both('#5d0c12', h.GL, x => S2(s => { h.poly(x, [[s * .42, y + .0], [s * .9, y - .03], [s * .92, y + .14], [s * .42, y + .1]]); x.fill(); })); h.both('#ff2a30', h.BK, x => S2(s => h.line(x, [[s * .46, y + .075], [s * .86, y + .1], [s * .86, y + .0], [s * .62, y + .015]], .032))); h.both('#c9ccd2', h.PM, x => h.line(x, [[-.4, y + .05], [.4, y + .05]], .018)); },
  voltio(h, y) { h.both('#0c0d10', h.MT, x => { h.round(x, -.88, y, 1.76, .13, .05); x.fill(); }); h.both('#ff2a30', h.BK, x => { h.round(x, -.84, y + .05, 1.68, .035, .015); x.fill(); S2(s => { for (const q of [.55, .67, .79]) { h.round(x, s * q - .04, y + .015, .08, .02, .005); x.fill(); } }); }); },
  quimera(h, y) { h.mesh(-.9, .44, 1.8, .3); h.both('#ff2a30', h.BK, x => S2(s => { h.line(x, [[s * .34, y + .08], [s * .62, y + .03], [s * .9, y + .11]], .034); h.line(x, [[s * .62, y + .03], [s * .78, y - .09]], .034); })); }
};
function carModel(i) { const c = CARS[i]; return c.model || (c.model = { body: buildCar(c), wf: buildWheel(c, 0), wr: buildWheel(c, 1), cal: buildCaliper(c), inn: c.door && buildDoorsIn(c), act: c.active && buildActive() }); }
