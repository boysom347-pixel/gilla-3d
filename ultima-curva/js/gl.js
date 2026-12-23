// Motor gráfico: matemáticas, constructor de mallas, sombreadores y pases de dibujo (WebGL2 sin librerías)
'use strict';
const V = {
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s], dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
  cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
  len: a => Math.hypot(a[0], a[1], a[2]), norm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  mix: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
};
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const M = {
  id: () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
  mul(a, b) { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; },
  T: (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1], S: (x, y, z) => [x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1],
  RX(a) { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; },
  RY(a) { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; },
  RZ(a) { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; },
  chain(...m) { return m.reduce((a, b) => M.mul(a, b)); },
  pt: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]],
  dir: (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2], m[1] * p[0] + m[5] * p[1] + m[9] * p[2], m[2] * p[0] + m[6] * p[1] + m[10] * p[2]],
  persp(f, a, n, r, ox = 0, oy = 0) { const t = 1 / Math.tan(f / 2); return [t / a, 0, 0, 0, 0, t, 0, 0, -ox, -oy, (r + n) / (n - r), -1, 0, 0, 2 * r * n / (n - r), 0]; },
  ortho(s, n, f) { return [1 / s, 0, 0, 0, 0, 1 / s, 0, 0, 0, 0, -2 / (f - n), 0, 0, 0, -(f + n) / (f - n), 1]; },
  look(e, t, up) { const z = V.norm(V.sub(e, t)), x = V.norm(V.cross(up, z)), y = V.cross(z, x); return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -V.dot(x, e), -V.dot(y, e), -V.dot(z, e), 1]; }
};
// Curva monótona por estaciones: keys = [[z, a, b, c...], ...] de menor a mayor z
function profile(keys) {
  const n = keys.length, k = keys[0].length - 1, tan = keys.map(() => new Array(k).fill(0));
  for (let j = 0; j < k; j++) {
    const d = []; for (let i = 0; i < n - 1; i++) d.push((keys[i + 1][j + 1] - keys[i][j + 1]) / (keys[i + 1][0] - keys[i][0]));
    for (let i = 0; i < n; i++) tan[i][j] = i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]);
  }
  return z => {
    z = clamp(z, keys[0][0], keys[n - 1][0]); let i = 0; while (i < n - 2 && z > keys[i + 1][0]) i++;
    const h = keys[i + 1][0] - keys[i][0], t = (z - keys[i][0]) / h, t2 = t * t, t3 = t2 * t, o = [];
    for (let j = 0; j < k; j++) o.push((2 * t3 - 3 * t2 + 1) * keys[i][j + 1] + (t3 - 2 * t2 + t) * h * tan[i][j] + (3 * t2 - 2 * t3) * keys[i + 1][j + 1] + (t3 - t2) * h * tan[i + 1][j]);
    return o;
  };
}
function spline(pts, t) { // Catmull-Rom abierta, t en 0..1
  const n = pts.length - 1, f = clamp(t, 0, 1) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i;
  const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(n, i + 2)];
  return b.map((_, k) => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u));
}
// ---- Constructor de mallas. Vértice: pos3 normal3 uv2 color3 material3 (brillo, emisión, modo textura)
class MB {
  constructor() { this.v = []; this.i = []; this.n = 0; this.c = [1, 1, 1]; this.m = [.1, 0, 0]; this.t = null; }
  mat(c, g = .1, e = 0, t = 0) { this.c = typeof c === 'string' ? hex(c) : c; this.m = [g, e, t]; return this; }
  at(m) { this.t = m || null; return this; }
  vert(p, n, u = 0, w = 0) {
    if (this.t) { p = M.pt(this.t, p); n = V.norm(M.dir(this.t, n)); }
    this.v.push(p[0], p[1], p[2], n[0], n[1], n[2], u, w, this.c[0], this.c[1], this.c[2], this.m[0], this.m[1], this.m[2]); return this.n++;
  }
  quad(a, b, c, d, uv = [0, 0, 1, 1]) {
    const n = V.norm(V.cross(V.sub(b, a), V.sub(d, a))), k = this.n;
    this.vert(a, n, uv[0], uv[3]); this.vert(b, n, uv[2], uv[3]); this.vert(c, n, uv[2], uv[1]); this.vert(d, n, uv[0], uv[1]);
    this.i.push(k, k + 1, k + 2, k, k + 2, k + 3); return this;
  }
  box(x, y, z, w, h, d, taper = 1, uv) { // centro, tamaño, estrechamiento arriba
    w /= 2; h /= 2; d /= 2; const W = w * taper, D = d * taper;
    const p = [[-w, -h, -d], [w, -h, -d], [w, -h, d], [-w, -h, d], [-W, h, -D], [W, h, -D], [W, h, D], [-W, h, D]].map(q => [q[0] + x, q[1] + y, q[2] + z]);
    const f = (a, b, c, e, u) => this.quad(p[a], p[b], p[c], p[e], u);
    f(3, 2, 6, 7, uv); f(1, 0, 4, 5, uv); f(2, 1, 5, 6, uv); f(0, 3, 7, 4, uv); f(7, 6, 5, 4, [0, 0, 0, 0]); f(0, 1, 2, 3, [0, 0, 0, 0]); return this;
  }
  grid(R, C, fn, closed = false, uvf) { // superficie suave
    const P = [], N = []; for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { P.push(fn(r, c)); N.push([0, 0, 0]); }
    const F = [], ix = (r, c) => r * C + (closed ? c % C : c), cc = closed ? C : C - 1;
    for (let r = 0; r < R - 1; r++) for (let c = 0; c < cc; c++) F.push([ix(r, c), ix(r, c + 1), ix(r + 1, c + 1), ix(r + 1, c)]);
    for (const q of F) { const n = V.cross(V.sub(P[q[2]], P[q[0]]), V.sub(P[q[3]], P[q[1]])); for (const k of q) N[k] = V.add(N[k], n); }
    const b = this.n; P.forEach((p, k) => { const u = uvf ? uvf(Math.floor(k / C), k % C) : [0, 0]; this.vert(p, V.norm(N[k]), u[0], u[1]); });
    for (const q of F) this.i.push(b + q[0], b + q[1], b + q[2], b + q[0], b + q[2], b + q[3]); return this;
  }
  lathe(prof, seg = 16, axis = 'y') { // prof = [[r,h],...]
    return this.grid(prof.length, seg, (r, c) => { const a = c / seg * Math.PI * 2, R = prof[r][0], h = prof[r][1], x = Math.cos(a) * R, y = Math.sin(a) * R; return axis === 'x' ? [h, x, y] : axis === 'z' ? [x, y, h] : [x, h, -y]; }, true);
  }
  tube(pts, rad, seg = 8, steps) {
    const S = steps || pts.length, rf = typeof rad === 'function' ? rad : () => rad, P = []; for (let i = 0; i < S; i++) P.push(steps ? spline(pts, i / (S - 1)) : pts[i]);
    return this.grid(S, seg, (r, c) => {
      const d = V.norm(V.sub(P[Math.min(S - 1, r + 1)], P[Math.max(0, r - 1)])); const u = V.norm(V.cross(d, Math.abs(d[1]) > .9 ? [1, 0, 0] : [0, 1, 0])), w = V.cross(d, u);
      const a = c / seg * Math.PI * 2, R = rf(r / (S - 1)); return V.add(P[r], V.add(V.mul(u, Math.cos(a) * R), V.mul(w, Math.sin(a) * R)));
    }, true);
  }
  ball(x, y, z, rx, ry = rx, rz = rx, seg = 14, noise) {
    const R = Math.max(5, seg >> 1) + 1; return this.grid(R, seg, (r, c) => { const a = r / (R - 1) * Math.PI, b = c / seg * Math.PI * 2, k = noise ? noise(r === 0 || r === R - 1 ? 0 : c, r) : 1; return [x + Math.sin(a) * Math.cos(b) * rx * k, y + Math.cos(a) * ry * k, z - Math.sin(a) * Math.sin(b) * rz * k]; }, true);
  }
}
// ---- Sombreadores
const GLSKY = `
uniform vec3 uZen,uHor,uGnd,uSunD,uSunC;uniform float uNight,uTime;
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
vec3 sky(vec3 d){float y=d.y,s=max(dot(d,uSunD),0.);vec3 c=mix(uHor,uZen,pow(clamp(y,0.,1.),.55));
c+=uSunC*(pow(s,6.)*.07+pow(s,40.)*.16)*(1.-uNight*.8);if(y<0.)c=mix(c,uGnd,smoothstep(0.,-.22,y));return c;}
vec3 tone(vec3 x){x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(.4545));}
`;
const VS = `#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 u;layout(location=3)in vec3 c;layout(location=4)in vec3 m;layout(location=5)in vec4 i0;layout(location=6)in vec4 i1;
uniform mat4 uVP,uM,uSM;uniform float uSway,uTime;out vec3 P,N,C,Mt,L;out vec2 U;out vec4 S;out float Sd;
void main(){vec3 q=p*i1.xyz,k=n/i1.xyz;float a=cos(i0.w),b=sin(i0.w);q.xz=vec2(a*q.x+b*q.z,-b*q.x+a*q.z);k.xz=vec2(a*k.x+b*k.z,-b*k.x+a*k.z);
q+=i0.xyz;vec4 w=uM*vec4(q,1);if(uSway>0.){float h=max(p.y-2.,0.);w.xz+=vec2(sin(uTime*1.4+i0.x),cos(uTime*1.1+i0.z))*h*h*.004*uSway;}
P=w.xyz;N=mat3(uM)*k;C=c;Mt=m;U=u;L=p;S=uSM*vec4(w.xyz+normalize(N)*.06,1);Sd=i1.w;gl_Position=uVP*w;}`;
const FS = `#version 300 es
precision highp float;precision highp sampler2DShadow;in vec3 P,N,C,Mt,L;in vec2 U;in vec4 S;in float Sd;out vec4 o;
uniform vec3 uEye,uAmb,uFogC,uTint;uniform float uFog,uBrake,uLamp,uWater,uShOn,uWet;uniform vec4 uArch,uDoor;uniform float uArchX,uDS;
uniform sampler2D uTex,uTexM;uniform sampler2DShadow uSh;uniform vec3 uHP,uHD;uniform float uHI;
${GLSKY}
vec3 env(vec3 r,float g){vec3 c=sky(r);if(uNight>.5){float a=atan(r.x,r.z)*14.,f=floor(a);float t=h1(f*7.3);c+=(t<.33?vec3(1.,.16,.45):t<.66?vec3(.1,.75,.95):vec3(1.,.6,.2))*step(.45,h1(f))*smoothstep(.0,.06,r.y)*smoothstep(.5,.1,r.y)*.9*smoothstep(0.,.25,fract(a))*smoothstep(1.,.7,fract(a));}
else c*=.72+.5*smoothstep(-.02,.06,r.y);return c;}
float shadow(float nl){if(uShOn<.5)return 1.;vec3 q=S.xyz/S.w*.5+.5;if(q.x<.01||q.x>.99||q.y<.01||q.y>.99||q.z>1.)return 1.;float b=.0007+.0012*(1.-nl),t=1./float(textureSize(uSh,0).x),s=0.;
for(int i=0;i<5;i++){vec2 d=i==0?vec2(0):vec2(i<3?-1.1:1.1,(i&1)==0?-1.1:1.1);s+=texture(uSh,vec3(q.xy+d*t,q.z-b));}s/=5.;vec2 e=abs(q.xy-.5)*2.;return mix(s,1.,smoothstep(.85,.98,max(e.x,e.y)));}
void main(){vec3 v=normalize(uEye-P),n=normalize(N);float dist=length(uEye-P);vec3 a=C;float g=Mt.x,e=Mt.y;bool bk=false;if(uDoor.w>.5){bool d=L.z>uDoor.x&&L.z<uDoor.y&&L.y>uDoor.z&&abs(L.x)>.5;if(uDoor.w<1.5?d:(!d||L.x*uDS<0.))discard;bk=Mt.z>.5&&dot(n,v)<0.;}
if(Mt.z>2.5){vec2 d1=vec2(L.z-uArch.x,L.y-uArch.z),d2=vec2(L.z-uArch.y,L.y-uArch.z);if(abs(L.x)>uArchX&&min(length(d1),length(d2))<uArch.w)discard;}
if(Mt.z>.5){vec3 t=texture(uTex,U).rgb,m=texture(uTexM,U).rgb;a*=t;g*=m.x;e=e*m.y+uBrake*m.z*2.2+uLamp*m.z*.35;}
a=pow(a,vec3(2.2))*uTint;if(Sd>0.)a*=.78+.44*Sd;
if(bk){a=vec3(.012);g=.05;e=0.;}if(dot(n,v)<0.)n=-n;
if(uWater>.5){vec2 q=P.xz;float T=uTime;vec2 w=vec2(0);float f=.05,am=.09;for(int i=0;i<6;i++){float an=float(i)*2.4+.6;vec2 d=vec2(cos(an),sin(an));w+=d*cos(dot(d,q)*f+T*(.7+f*3.))*am;f*=1.83;am*=.93;}w*=1./(1.+dist*.006);n=normalize(vec3(w.x,1.,w.y));
vec3 r=reflect(-v,n);r.y=abs(r.y);float F=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 c=mix(a*(uAmb+uSunC*.18),sky(r),F);c+=uSunC*pow(max(dot(r,uSunD),0.),220.)*3.;float fg=1.-exp(-dist*uFog*.7);o=vec4(tone(mix(c,sky(vec3(-v.x,.01,-v.z)),fg)),1);return;}
float nl=max(dot(n,uSunD),0.),sh=nl>0.?shadow(nl):0.;
vec3 hemi=mix(uGnd*.55+uAmb*.35,uAmb,n.y*.5+.5);vec3 lit=hemi+uSunC*nl*sh;
if(uHI>0.){vec3 d=P-uHP;float dl=length(d);d/=dl;float k=smoothstep(.86,.985,dot(d,uHD))*uHI/(1.+dl*dl*.0022);lit+=vec3(1.,.93,.8)*k*max(dot(n,-d)*.7+.3,0.);}
vec3 c=a*lit;
if(g>.02){vec3 r=reflect(-v,n);float nv=max(dot(n,v),0.);float gl=g;if(uWet>.5&&Mt.z>.5&&Mt.z<2.5)gl*=.18+.75*smoothstep(.25,.8,ns(P.xz*.12));float F=(.05+.95*pow(1.-nv,5.))*gl;if(g>1.)F=mix(F,1.,.55);
vec3 er=env(r,g);c=mix(c,er*(g>1.?a*.95+.05:vec3(1.)),clamp(F+gl*.05,0.,1.)*mix(.55,1.,sh));
vec3 hv=normalize(v+uSunD);float pw=mix(20.,420.,min(g,1.));c+=uSunC*pow(max(dot(n,hv),0.),pw)*sh*min(g,1.)*mix(.25,1.6,min(g,1.));}
c+=a*e*3.;
float fg=1.-exp(-pow(dist*uFog,1.35));c=mix(c,sky(normalize(vec3(-v.x,max(-v.y,.0)+.015,-v.z))),fg);
o=vec4(tone(c),1);}`;
const SKYV = `#version 300 es
out vec2 q;void main(){q=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(q,.99999,1);}`;
const SKYF = `#version 300 es
precision highp float;in vec2 q;out vec4 o;uniform vec3 uX,uY,uZ;uniform vec4 uPj;uniform float uCloud;
${GLSKY}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*ns(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){vec3 d=normalize(uX*((q.x-uPj.z)*uPj.x)+uY*((q.y-uPj.w)*uPj.y)-uZ);vec3 c=sky(d);float s=max(dot(d,uSunD),0.);
c+=uSunC*smoothstep(.99935,.9997,s)*(uNight>.5?1.2:5.)*smoothstep(-.01,.02,d.y);
if(d.y>0.){if(uNight>.5){vec2 g=vec2(atan(d.x,d.z)*90.,asin(d.y)*110.);vec2 i=floor(g);float h=h2(i);vec2 f=fract(g)-.5;c+=vec3(.9,.95,1.)*step(.965,h)*smoothstep(.16,.0,length(f))*(h-.95)*22.*smoothstep(.03,.3,d.y);}
vec2 p=d.xz/(d.y+.12)*1.15+uTime*.004;float f=fbm(p),k=smoothstep(.46,.82,f)*uCloud*smoothstep(0.,.16,d.y);float li=clamp((f-fbm(p+uSunD.xz*.12))*3.+.5,0.,1.);
vec3 cc=mix(uHor*.72+uZen*.35,uHor*1.05+uSunC*.32,li);c=mix(c,cc,k*.85);}
o=vec4(tone(c),1);}`;
const DEPV = `#version 300 es
layout(location=0)in vec3 p;layout(location=5)in vec4 i0;layout(location=6)in vec4 i1;uniform mat4 uVP,uM;
void main(){vec3 q=p*i1.xyz;float a=cos(i0.w),b=sin(i0.w);q.xz=vec2(a*q.x+b*q.z,-b*q.x+a*q.z);gl_Position=uVP*uM*vec4(q+i0.xyz,1);}`;
const PV = `#version 300 es
layout(location=0)in vec4 a;layout(location=1)in vec4 c;layout(location=2)in float k;uniform mat4 uVP;uniform vec3 uX,uY;out vec2 q;out vec4 C;flat out float K;
void main(){q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;C=c;K=k;gl_Position=uVP*vec4(a.xyz+(uX*q.x+uY*q.y)*a.w,1);}`;
const PF = `#version 300 es
precision mediump float;in vec2 q;in vec4 C;flat in float K;out vec4 o;void main(){float r=dot(q,q);if(r>1.)discard;float a=C.a*(1.-r)*(1.-r);o=vec4(C.rgb*a,a*K);}`;
const FV = `#version 300 es
layout(location=0)in vec3 p;layout(location=1)in vec4 c;uniform mat4 uVP;out vec4 C;void main(){C=c;gl_Position=uVP*vec4(p,1);gl_Position.z-=.0004*gl_Position.w;}`;
const FF = `#version 300 es
precision mediump float;in vec4 C;out vec4 o;void main(){o=C;}`;
const BF = `#version 300 es
precision mediump float;in vec2 q;out vec4 o;uniform sampler2D uT;uniform vec2 uD;uniform float uB;
void main(){vec2 u=q*.5+.5;vec3 s=vec3(0);if(uB>.5){for(int i=0;i<4;i++){vec3 c=texture(uT,u+uD*vec2(i&1,i>>1)*2.-uD).rgb;float m=dot(c,vec3(.4,.4,.2));s+=c*smoothstep(.72,1.,m)*.25;}}
else{s=texture(uT,u).rgb*.227;s+=(texture(uT,u+uD*1.38).rgb+texture(uT,u-uD*1.38).rgb)*.316;s+=(texture(uT,u+uD*3.23).rgb+texture(uT,u-uD*3.23).rgb)*.0703;}o=vec4(s,1);}`;
const CF = `#version 300 es
precision mediump float;in vec2 q;out vec4 o;uniform sampler2D uT,uG;uniform float uR,uF;uniform vec2 uC;
void main(){vec2 u=q*.5+.5;vec3 c=texture(uT,u).rgb;if(uR>.001){vec2 d=(u-uC)*uR;float l=smoothstep(.12,.6,length(u-uC));vec3 s=c;for(int i=1;i<8;i++)s+=texture(uT,u-d*l*float(i)/8.).rgb;c=s/8.;}
c+=texture(uG,u).rgb*.55;c=mix(c,c*c*(3.-2.*c),.18);c*=1.-.22*dot(q*.75,q*.75);o=vec4(c*uF,1);}`;

const G = {
  init(cv) {
    const gl = this.gl = cv.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' }); if (!gl) return false;
    this.cv = cv; this.aniso = gl.getExtension('EXT_texture_filter_anisotropic');
    this.main = this.prog(VS, FS); this.skyP = this.prog(SKYV, SKYF); this.dep = this.prog(DEPV, FF.replace('in vec4 C;', '').replace('o=C', 'o=vec4(1)')); this.part = this.prog(PV, PF); this.flat = this.prog(FV, FF); this.blur = this.prog(SKYV, BF); this.comp = this.prog(SKYV, CF);
    this.white = this.tex(null); this.empty = gl.createVertexArray(); this.scale = 1; this.shSize = 2048;
    this.shT = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.shT); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, this.shSize, this.shSize);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.shF = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, this.shF); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.shT, 0); gl.drawBuffers([gl.NONE]);
    this.pb = gl.createBuffer(); this.pva = gl.createVertexArray(); gl.bindVertexArray(this.pva); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb);
    [[0, 4, 0], [1, 4, 16], [2, 1, 32]].forEach(([l, s, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 36, o); gl.vertexAttribDivisor(l, 1); });
    this.fb = gl.createBuffer(); this.fva = gl.createVertexArray(); gl.bindVertexArray(this.fva); gl.bindBuffer(gl.ARRAY_BUFFER, this.fb);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12); gl.bindVertexArray(null);
    return true;
  },
  prog(v, f) {
    const gl = this.gl, p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = [gl.getUniformLocation(p, a.name), a.type]; }
    return { p, u };
  },
  set(P, o) { const gl = this.gl; for (const k in o) { const u = P.u[k]; if (!u) continue; const v = o[k]; switch (u[1]) { case gl.FLOAT: gl.uniform1f(u[0], v); break; case gl.FLOAT_VEC2: gl.uniform2fv(u[0], v); break; case gl.FLOAT_VEC3: gl.uniform3fv(u[0], v); break; case gl.FLOAT_VEC4: gl.uniform4fv(u[0], v); break; case gl.FLOAT_MAT4: gl.uniformMatrix4fv(u[0], false, v); break; default: gl.uniform1i(u[0], v); } } },
  mesh(b, inst) {
    const gl = this.gl, va = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer(), m = { va, n: b.i.length, inst: null, ic: 0, bufs: [vb, ib] };
    gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(b.v), gl.STATIC_DRAW);
    [[0, 3, 0], [1, 3, 12], [2, 2, 24], [3, 3, 32], [4, 3, 44]].forEach(([l, s, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, 56, o); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(b.i), gl.STATIC_DRAW);
    if (inst) { m.inst = gl.createBuffer(); m.bufs.push(m.inst); m.all = inst; m.tmp = new Float32Array(inst.length * 8); gl.bindBuffer(gl.ARRAY_BUFFER, m.inst); gl.bufferData(gl.ARRAY_BUFFER, m.tmp.byteLength, gl.DYNAMIC_DRAW);[5, 6].forEach((l, i) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 4, gl.FLOAT, false, 32, i * 16); gl.vertexAttribDivisor(l, 1); }); }
    gl.bindVertexArray(null); return m;
  },
  free(m) { const gl = this.gl; m.bufs.forEach(b => gl.deleteBuffer(b)); gl.deleteVertexArray(m.va); },
  cull(m, test) { let k = 0; for (const q of m.all) if (test(q)) { m.tmp.set(q, k * 8); k++; } m.ic = k; const gl = this.gl; gl.bindBuffer(gl.ARRAY_BUFFER, m.inst); if (k) gl.bufferSubData(gl.ARRAY_BUFFER, 0, m.tmp.subarray(0, k * 8)); },
  draw(m) { const gl = this.gl; gl.bindVertexArray(m.va); if (m.inst) { if (m.ic) gl.drawElementsInstanced(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0, m.ic); } else { gl.vertexAttrib4f(5, 0, 0, 0, 0); gl.vertexAttrib4f(6, 1, 1, 1, 0); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_INT, 0); } },
  tex(cv, rep = false, old) {
    const gl = this.gl, t = old || gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (cv) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 0, 255]));
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const w = rep ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
    if (this.aniso) gl.texParameterf(gl.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t;
  },
  bind(t, m) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, m || this.white); },
  size() {
    const gl = this.gl, cv0 = this.cv.parentNode, d = Math.min(devicePixelRatio || 1, 1.75) * this.scale, w = Math.max(2, Math.round(cv0.clientWidth * d)), h = Math.max(2, Math.round(cv0.clientHeight * d));
    if (this.w === w && this.h === h) return; this.w = this.cv.width = w; this.h = this.cv.height = h;
    if (this.tg) for (const x of this.tg) x.f && gl.deleteFramebuffer(x.f), x.t && gl.deleteTexture(x.t), x.r && x.r.forEach(r => gl.deleteRenderbuffer(r));
    const mk = (w, h) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, w, h); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; };
    const f = gl.createFramebuffer(), a = gl.createRenderbuffer(), b = gl.createRenderbuffer(), s = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.bindRenderbuffer(gl.RENDERBUFFER, a); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, gl.RGBA8, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, a);
    gl.bindRenderbuffer(gl.RENDERBUFFER, b); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, b);
    this.tg = [{ f, r: [a, b] }, mk(w, h), mk(Math.max(1, w >> 2), Math.max(1, h >> 2)), mk(Math.max(1, w >> 2), Math.max(1, h >> 2))];
  },
  particles(vp, X, Y, data, n) { const gl = this.gl; if (!n) return; gl.useProgram(this.part.p); this.set(this.part, { uVP: vp, uX: X, uY: Y }); gl.bindVertexArray(this.pva); gl.bindBuffer(gl.ARRAY_BUFFER, this.pb); gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n * 9), gl.DYNAMIC_DRAW); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); },
  flats(vp, data, n) { const gl = this.gl; if (!n) return; gl.useProgram(this.flat.p); this.set(this.flat, { uVP: vp }); gl.bindVertexArray(this.fva); gl.bindBuffer(gl.ARRAY_BUFFER, this.fb); gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, n * 7), gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, n); },
  post(rad, cx, cy, fade) {
    const gl = this.gl, [a, b, c, d] = this.tg; gl.bindFramebuffer(gl.READ_FRAMEBUFFER, a.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, b.f); gl.blitFramebuffer(0, 0, this.w, this.h, 0, 0, this.w, this.h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.bindVertexArray(this.empty); gl.useProgram(this.blur.p); gl.activeTexture(gl.TEXTURE0);
    const go = (src, dst, D, B) => { gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.viewport(0, 0, dst.w, dst.h); gl.bindTexture(gl.TEXTURE_2D, src.t); this.set(this.blur, { uT: 0, uD: D, uB: B }); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    go(b, c, [1 / this.w, 1 / this.h], 1); for (const k of [1, 2.2]) { go(c, d, [k / c.w, 0], 0); go(d, c, [0, k / c.h], 0); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.w, this.h); gl.useProgram(this.comp.p); gl.bindTexture(gl.TEXTURE_2D, b.t); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, c.t); this.set(this.comp, { uT: 0, uG: 1, uR: rad, uC: [cx, cy], uF: fade }); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST);
  }
};
