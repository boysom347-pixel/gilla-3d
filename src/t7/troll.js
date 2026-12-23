/* ---------- 😈 VERSIÓN TROLL ---------- */
var s8bGateW=null,trJS_at=1e9,TROLL=true,trNm='BRAULIO',trInv=false,trInvT=0,trSlow=true,trBan=null,trSustoT=0,trInvNext=0,trFakeMk=null,trFakeT=0,trGO=false,trWin=0,trParty=null,trPartyDone=false,trCocoDone=false,trElT=0,trConf=[];

function trName(){return(trNm||'TU PRIMO').toUpperCase()}
function trAsk(){if(trNm||!document.body||!document.body.appendChild)return;const d=document.createElement('div');d.id='trAsk';d.style.cssText='position:fixed;inset:0;z-index:99999;background:rgba(10,6,14,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font-family:sans-serif;color:#fff;text-align:center;padding:20px';
d.innerHTML='<div style="font-size:30px;font-weight:900">🦍 GILLA 3D 👹</div><div style="font-size:16px;opacity:.8">Antes de jugar…</div><div style="font-size:20px;font-weight:700">¿Cómo te llamas?</div><input id="trIn" maxlength="14" style="font-size:22px;padding:10px 14px;border-radius:12px;border:2px solid #c83a3a;background:#1a1420;color:#fff;text-align:center;width:240px" placeholder="Tu nombre"><button id="trOk" style="font-size:20px;padding:12px 28px;border-radius:14px;border:0;background:#c83a3a;color:#fff;font-weight:800">¡Listo!</button>';
document.body.appendChild(d);const go=()=>{const v=(document.getElementById('trIn').value||'').trim();if(!v)return;trNm=v;try{localStorage.setItem('mm_troll_nm',v)}catch(e){}d.remove()};document.getElementById('trOk').onclick=go;document.getElementById('trIn').onkeydown=e=>{if(e.key==='Enter')go()}}

function trNames(){const N=trName();return[N+' PERDEDOR','AQUÍ NO HAY NADA, '+N,N+' HUELE A BANANA','TIENDA DE '+N,N+' ES UN MANIKI','PELUCAS PARA '+N,N+' NO SABE JUGAR','HOLA '+N+' 👋']}
// ----- sustos -----
function trScream(){shake=1.4;flash=.6;for(let i=0;i<5;i++)setTimeout(()=>{tone(900+Math.random()*700,300+Math.random()*300,.25,'sawtooth',.12)},i*90);if(!document.body||!document.body.appendChild)return;const v=document.createElement('div');v.style.cssText='position:fixed;inset:0;z-index:9998;pointer-events:none;box-shadow:inset 0 0 200px 60px rgba(255,0,0,.75)';document.body.appendChild(v);setTimeout(()=>v.remove(),700)}
// ----- confeti -----
function trConfetti(x,y,z){for(let i=0;i<40;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,.02),new THREE.MeshBasicMaterial({color:['#ff3a3a','#3a8aff','#ffd040','#3aff8a','#ff3aff'][i%5]}));m.position.set(x,y,z);sc.add(m);trConf.push({m,vx:(Math.random()-.5)*6,vy:2+Math.random()*4,vz:(Math.random()-.5)*6,t:0})}tone(800,1600,.15,'square',.06);setTimeout(()=>tone(1200,2000,.2,'square',.06),120)}
// ----- GAME OVER falso -----
async function trFakeGO(){if(trGO)return;trGO=true;if(!document.body||!document.body.appendChild)return;const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:sans-serif;color:#ff3030;font-size:46px;font-weight:900;text-align:center';d.innerHTML='GAME OVER<div style="font-size:18px;color:#ccc;margin-top:10px">Un Maniki te atrapó…</div>';document.body.appendChild(d);
tone(400,200,.6,'triangle',.08);setTimeout(()=>tone(300,150,.7,'triangle',.08),500);setTimeout(()=>tone(200,80,1.2,'triangle',.08),1100);const st=s8bGo;s8bGo=false;await sleepS(3.2);d.innerHTML='😂<div style="font-size:34px;color:#ffd040;margin-top:8px">Nah, era broma</div><div style="font-size:18px;color:#ccc;margin-top:8px">Sigue jugando, '+trName()+'</div>';await sleepS(2);d.remove();s8bGo=st}
// ----- Coco traidor -----
async function trCocoTraitor(){if(trCocoDone||!s8bFr)return;trCocoDone=true;const F=s8bFr;s8bGo=false;CAP.className='furia';CAP.textContent='🐒 «Jejeje… jejeje…»';tone(300,500,.4,'sine',.05);await sleepS(2);
let mk=null;try{mk=wvReg(cvReg(mkMon2(),mkManiki),'mq')}catch(e){try{mk=mkMon2()}catch(e2){}}if(mk){mk.active=true;mk.x=mk.lx=F.x;mk.z=mk.lz=F.z;mk.yaw=mk.tyaw=Math.atan2(-(me.z-F.z),me.x-F.x);mk.g.visible=true;try{pose(mk,.016)}catch(e){}mk.g.position.y+=S8B_FH*2}F.g.visible=false;trScream();CAP.textContent='🧍 «¡¡¡NUNCA FUI COCO!!!»';await sleepS(2.4);
if(mk){try{sc.remove(mk.g)}catch(e){}}F.g.visible=true;trConfetti(F.x,S8B_FH*2+1.5,F.z);CAP.textContent='🐒 «😂😂 ¡Era broma! Soy yo, Coco. Hubieras visto tu cara, '+trName()+'.»';await sleepS(3.2);CAP.className='';CAP.textContent='';s8bGo=true}
// ----- tienda trampa -----
async function trPartyGo(S){if(trPartyDone)return;trPartyDone=true;trParty={S,mks:[],end:T+9};toast('🚪 ¡La cortina se cerró detrás de ti!',1.6);tone(120,60,.8,'sawtooth',.08);
const C=s8bUV2(S,(S.u0+S.u1)/2,5);for(let k=0;k<3;k++){let o=null;try{o=wvReg(cvReg(mkMon2(),mkManiki),'mq')}catch(e){try{o=mkMon2()}catch(e2){}}if(!o)continue;const u=(S.u0+S.u1)/2+(k-1)*2.2,p=s8bUV2(S,u,6);o.active=true;o.x=o.lx=TX11+p[0];o.z=o.lz=p[1];o.g.visible=true;trParty.mks.push(o)}
const dr=s8bUV2(S,(S.u0+S.u1)/2,.5);const sh=new THREE.Mesh(new THREE.BoxGeometry(S.dw*2+.6,3.6,.15),new THREE.MeshStandardMaterial({color:'#8a9098',metalness:.8,roughness:.3}));sh.position.set(TX11+dr[0],S.f*S8B_FH+1.8,dr[1]);sh.rotation.y=S.ry;sc.add(sh);trParty.sh=sh;const L=new THREE.PointLight('#ff40ff',2,14);L.position.set(TX11+C[0],S.f*S8B_FH+4,C[1]);sc.add(L);trParty.L=L;await sleepS(1.4);CAP.className='furia';CAP.textContent='🎉🕺 ¡FIESTA DE MANIKIS! 🕺🎉';
const N=[523,659,784,1047,784,659];for(let i=0;i<36&&trParty;i++){tone(N[i%6],N[i%6],.12,'square',.05);if(i%4==0)tone(130,130,.15,'sine',.08);await sleepS(.19)}
CAP.textContent='😂 Era una fiesta. ¡Aquí NO hay fusibles gratis, '+trName()+'!';if(trParty){trParty.mks.forEach(o=>{trConfetti(o.x,S.f*S8B_FH+1.5,o.z);sc.remove(o.g)});sc.remove(trParty.L);sc.remove(trParty.sh)}trParty=null;await sleepS(2.6);CAP.className='';CAP.textContent=''}
function trPartyOK(x,z){if(!trParty)return true;const S=trParty.S;const a=s8bUV2(S,S.u0,0),b=s8bUV2(S,S.u1,10);const lx=x-TX11;const inside=lx>Math.min(a[0],b[0])&&lx<Math.max(a[0],b[0])&&z>Math.min(a[1],b[1])&&z<Math.max(a[1],b[1]);const fr=s8bUV2(S,(S.u0+S.u1)/2,.6);return inside&&Math.hypot(lx-fr[0],z-fr[1])>1.4}
// ----- bucle troll (dentro de La tienda) -----
function trUpd(dt){if(!s8b||!me)return;
for(let i=trConf.length-1;i>=0;i--){const c=trConf[i];c.t+=dt;c.vy-=9*dt;c.m.position.x+=c.vx*dt;c.m.position.y+=c.vy*dt;c.m.position.z+=c.vz*dt;c.m.rotation.x+=dt*8;if(c.t>2.2){sc.remove(c.m);trConf.splice(i,1)}}
if(trParty){trParty.mks.forEach((o,k)=>{o.walking=false;o.yaw=o.tyaw=T*4+k*2;try{pose(o,dt)}catch(e){}o.g.position.y+=trParty.S.f*S8B_FH+Math.abs(Math.sin(T*8+k))*.5});if(trParty.L)trParty.L.color.setHSL((T*.8)%1,1,.6)}
trJSUpd(dt);if(s8bGateW)s8bGateW.position.y+=((s8bGate?3.8:0)-s8bGateW.position.y)*Math.min(1,dt*1.2);if(!s8bGo||cineCam||over)return;if(!trT0)trT0=T;
// luces que parpadean (más miedo)
const LL=mall11&&mall11.userData.L;if(LL){if(Math.random()<dt/6)LL.userData.off=T+.25+Math.random()*.4;LL.intensity=LL.userData.off>T?.05:.85}sc.fog.far=48;amb.intensity=.22;
// EL JUMPSCARE: de la nada (una vez entre 1.5 y 3 min, otra más adelante)
if(!trJST&&!trJSdone){trJST=-1;trJS_at=T+60+Math.random()*60}if(trJSdone<2&&typeof trJS_at!=='undefined'&&T>trJS_at&&!s8bRide&&!trParty){trJumpscare();trJS_at=T+100+Math.random()*50}
// banana automática a los 15 s
if(trSlow&&T-trT0>15){trSlow=false;if(trBan&&trBan.parent)trBan.parent.remove(trBan);trConfetti(me.x,1.5,me.z);toast('🍌 Toma, te regalamos la banana 😏 ¡Ahora sí eres rápido!',2.2)}
// mono lento + banana
if(trSlow&&!trBan&&mall11){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.TorusGeometry(.35,.12,8,16,Math.PI*1.1),new THREE.MeshStandardMaterial({color:'#ffd820',emissive:'#604800'}));b.rotation.z=.6;g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),new THREE.MeshBasicMaterial({color:'#ffe060',transparent:true,opacity:.18}));g.add(h);g.position.set(TX11-390,1.2,-386);mall11.add(g);trBan=g;toast('🐢 ¿Por qué caminas tan lento? 🍌 Toma la BANANA para ir más rápido',3)}
if(trBan&&trSlow){trBan.rotation.y+=dt*2;if(s8bFl===0&&Math.hypot(me.x-trBan.position.x,me.z-trBan.position.z)<1.6){trSlow=false;mall11.remove(trBan);trConfetti(me.x,1.5,me.z);toast('🍌 ¡Ahora sí eres rápido!',1.6)}}
// sustos
if(!trSustoT)trSustoT=T+40;if(T>trSustoT){trSustoT=T+45+Math.random()*45;if(!s8bMks.some(K=>K.st==='chase'))trScream()}
// controles al revés
if(!trInvNext)trInvNext=T+70;if(!trInv&&T>trInvNext){trInv=true;trInvT=T+6;toast('🙃 ¿Por qué todo está al revés?',1.6)}if(trInv&&T>trInvT){trInv=false;trInvNext=T+60+Math.random()*50}
// Maniki falso atrás de ti
if(!trFakeT)trFakeT=T+55;if(!trFakeMk&&T>trFakeT&&!s8bRide){let o=null;try{o=wvReg(cvReg(mkMon2(),mkManiki),'mq')}catch(e){try{o=mkMon2()}catch(e2){}}if(o){const bx=me.x-Math.cos(pyaw)*2.4,bz=me.z+Math.sin(pyaw)*2.4;const k=s8bI(bx-TX11,bz);if(k>=0&&s8bWK[s8bFl][k]){o.active=true;o.x=o.lx=bx;o.z=o.lz=bz;o.yaw=o.tyaw=pyaw;o.g.visible=true;trFakeMk={o,f:s8bFl,t:T};tone(70,50,.6,'sine',.03)}else{try{sc.remove(o.g)}catch(e){}trFakeT=T+5}}}
if(trFakeMk){const o=trFakeMk.o;try{pose(o,dt)}catch(e){}o.g.position.y+=trFakeMk.f*S8B_FH;const dx=o.x-me.x,dz=o.z-me.z,d=Math.hypot(dx,dz)||1;const seen=(dx*Math.cos(pyaw)-dz*Math.sin(pyaw))/d>.7;if(seen||T-trFakeMk.t>12||trFakeMk.f!==s8bFl){if(seen){trScream();toast('😂 ¡Ja! No era nada…',1.4)}sc.remove(o.g);trFakeMk=null;trFakeT=T+60+Math.random()*60}}
// GAME OVER falso (después del 2º fusible)
if(!trGO&&s8bGot>=2&&Math.random()<dt/20)trFakeGO();
// tienda trampa
if(!trPartyDone&&s8bFl===0){const S=s8bStores.find(q=>q.trap);if(S){const c=s8bUV2(S,(S.u0+S.u1)/2,4);if(Math.hypot(me.x-TX11-c[0],me.z-c[1])<3)trPartyGo(S)}}
if(trParty&&T>trParty.end){}
// Coco traidor
if(s8bFr&&s8bFr.follow&&!trCocoDone)trCocoTraitor()}
// elevador troll: piso equivocado / Maniki en la cabina
function trElevArrive(E,wasRide){if(wasRide)return;if(Math.random()<.4&&E.cab){let o=null;try{o=wvReg(cvReg(mkMon2(),mkManiki),'mq')}catch(e){}if(!o)return;o.active=true;o.x=o.lx=TX11+E.cx;o.z=o.lz=E.zd+E.sz*1.6;o.yaw=o.tyaw=E.sz>0?Math.PI/2:-Math.PI/2;o.g.visible=true;const fy=E.y;const tick=setInterval(()=>{try{pose(o,.016)}catch(e){}o.g.position.y+=fy},16);setTimeout(()=>{trScream();toast('🛗 ¡BU! 😂',1.2)},600);setTimeout(()=>{clearInterval(tick);trConfetti(o.x,fy+1.5,o.z);sc.remove(o.g)},2000)}}
function trElevTarget(E,t){if(Math.random()<.35){const alt=[0,1,2].filter(f=>f!==t&&f!==E.f);if(alt.length){setTimeout(()=>toast('🛗 Ups… ¿ese era tu piso? 😈',1.6),800);return alt[(Math.random()*alt.length)|0]}}return t}
function trWinTroll(){if(trWin)return false;trWin=1;s8bGo=false;flash=1;CAP.className='furia';CAP.textContent='¡¡ESCAPASTE!!';tone(600,1200,.4,'square',.06);
setTimeout(()=>{CAP.textContent='…mentira 😈';trScream();me.x=me.lx=TX11-340;me.z=me.lz=-400;s8bFl=0;me.fy=0;if(s8bFr){s8bFr.x=TX11-341;s8bFr.z=-401;s8bFr.fl=0;s8bFr.ride=false}const ks=s8bMks.filter(K=>!K.hide).slice(0,2);ks.forEach((K,i)=>{s8bMkPut(K,TX11-318+i*4,-399-i*2,0);K.st='chase';K.seenT=T;K.lx=me.x;K.lz=me.z});s8bGo=true;setTimeout(()=>{CAP.className='';CAP.textContent='';toast('😈 Ahora sí, ¡corre a la SALIDA, '+trName()+'!',2.4)},1800)},1500);return true}
function trPlan(){const N=trNames();let k=0;s8bStores.forEach((S,i)=>{if(S.type==='seg')return;if((i*7919)%11===0){S.nm=N[k++%N.length]}});const T0=s8bStores.find(S=>S.f===0&&S.i===0&&S.j===0&&S.side==='S'&&S.u1-S.u0<18);if(T0){T0.nm='FUSIBLES GRATIS AQUÍ';T0.trap=true;T0.type='ropa'}}
function trFakes(){const reals=s8bParts.filter(p=>!p.fake).slice(0,4);reals.forEach(P=>{const S=s8bStores.find(q=>q.f===P.f&&q.i===P.S.i&&q.j===P.S.j&&q!==P.S&&q.type!=='seg');if(!S)return;let pt=null;for(let k=0;k<40;k++){const u=S.u0+1.5+Math.random()*(S.u1-S.u0-2.5),v=1.6+Math.random()*6.4;const p=s8bUV2(S,u,v),ii=s8bI(p[0],p[1]);if(ii>=0&&s8bWK[S.f][ii]){pt=p;break}}if(!pt)return;const km=P.m.clone();km.position.set(TX11+pt[0],S.f*S8B_FH+1.1,pt[1]);mall11.add(km);s8bParts.push({m:km,x:TX11+pt[0],z:pt[1],f:S.f,nm:S.nm,S,fake:true})})}
setTimeout(()=>{try{chapPick=64;capBtn()}catch(e){}},400);
/* ----- solo el capítulo de La tienda en esta versión ----- */
(function(){try{const st=document.createElement('style');st.textContent='#nmCap,#nmNext,#nmDS,#nmGod,#nmMon,#nmPick,#nmEnd,#nmCos,#nmObs,#nmOld,#nmMdl,#mkTg,#mb5,#mbG,#mbL,#mbO{display:none!important}';document.head.appendChild(st)}catch(e){}
try{localStorage.setItem('mm_mkgl','1')}catch(e){}try{mkOn=true}catch(e){}
setInterval(()=>{try{if(chapPick!==64){chapPick=64;capBtn()}}catch(e){}},500)})();
/* ----- Manikis más aterradores (modelo GILLA oscurecido, más alto, ojos rojos) ----- */
var trWA=null;
function trScary(o){try{const W=o.wv;if(!W||W.userData.scary)return;W.userData.scary=true;W.scale.multiplyScalar(1.22);const tint=new THREE.Color('#9a6060');let head=null;
W.traverse(m=>{if(m.isMesh||m.isSkinnedMesh){const mats=Array.isArray(m.material)?m.material:[m.material];const nm=mats.map(q=>{const c=q.clone();if(c.color)c.color.multiply(tint);if(c.emissive)c.emissive.set('#200000');c.roughness=.35;return c});m.material=Array.isArray(m.material)?nm:nm[0]}if(m.isBone&&!head&&/head/i.test(m.name))head=m});
if(head){const em=new THREE.MeshBasicMaterial({color:'#ff1010'});[-1,1].forEach(k=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),em);e.position.set(k*.06,.1,.13);head.add(e)})}}catch(e){}}
setTimeout(()=>{try{if(typeof wvAttach==='function'&&!trWA){trWA=wvAttach;wvAttach=function(o){trWA(o);if(o&&o.wvK==='mq')trScary(o)}}}catch(e){}},200);
/* ----- EL JUMPSCARE: la cosa más aterradora ----- */
var trJS=null,trJST=0,trJSdone=0,trT0=0;
function mkTerror(){const g=new THREE.Group();const SK=new THREE.MeshStandardMaterial({color:'#b8aea4',roughness:.6}),SK2=new THREE.MeshStandardMaterial({color:'#8a7a70',roughness:.7}),HOLE=new THREE.MeshBasicMaterial({color:'#050202'}),MOUTH=new THREE.MeshStandardMaterial({color:'#3a0408',roughness:.4}),TOOTH=new THREE.MeshStandardMaterial({color:'#e8dcc0',roughness:.3}),BL=new THREE.MeshStandardMaterial({color:'#7a0008',roughness:.2,metalness:.2}),EYE=new THREE.MeshBasicMaterial({color:'#ffffff'}),HAIR=new THREE.MeshStandardMaterial({color:'#0a0808',roughness:.9}),NAIL=new THREE.MeshStandardMaterial({color:'#1a1410',roughness:.3});
const add=(geo,m,x,y,z,sx,sy,sz,p)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.scale.set(sx||1,sy||1,sz||1);(p||g).add(q);return q};
// cabeza alargada
const head=new THREE.Group();g.add(head);add(new THREE.SphereGeometry(.5,24,18),SK,0,.25,0,1,1.45,.9,head);add(new THREE.SphereGeometry(.42,18,14),SK2,0,.72,-.1,1.05,.8,.95,head);
// cuencas enormes con pupilas chiquitas
[-1,1].forEach(k=>{add(new THREE.SphereGeometry(.17,14,10),HOLE,k*.2,.48,.37,1.05,1.35,.6,head);const p=add(new THREE.SphereGeometry(.03,8,6),EYE,k*.2,.44,.48,1,1,1,head);p.userData.eye=k;add(new THREE.SphereGeometry(.05,8,6),BL,k*.2,.25,.42,.6,1.8,.4,head);add(new THREE.CylinderGeometry(.012,.004,.35,5),BL,k*.2,.12,.42,1,1,1,head)});
// boca que se abre hasta abajo
const jaw=new THREE.Group();jaw.position.set(0,-.02,.3);head.add(jaw);add(new THREE.SphereGeometry(.3,18,12,0,Math.PI*2,Math.PI*.5,Math.PI*.5),SK,0,0,.02,1.25,1.5,.7,jaw);const mouthIn=add(new THREE.SphereGeometry(.3,16,12),MOUTH,0,-.12,.36,1.35,1.25,.32,head);
for(let i=0;i<14;i++){const a=(i/13-.5)*2.4;const t=add(new THREE.ConeGeometry(.032,.16,5),TOOTH,Math.sin(a)*.36,-.0,.42+Math.cos(a)*.06,1,1,1,head);t.rotation.x=Math.PI;const b=add(new THREE.ConeGeometry(.03,.15,5),TOOTH,Math.sin(a)*.33,-.02,.16+Math.cos(a)*.05,1,1,1,jaw)}
for(let i=0;i<10;i++){const a=(i/9-.5)*2;add(new THREE.ConeGeometry(.022,.11,4),TOOTH,Math.sin(a)*.24,-.1,.43,1,1,1,head).rotation.x=Math.PI}
add(new THREE.SphereGeometry(.12,10,8),new THREE.MeshStandardMaterial({color:'#8a2030',roughness:.3}),0,-.12,.18,1.3,.4,1.4,jaw);
// sangre que escurre
for(let i=0;i<9;i++){const x=(Math.random()-.5)*.5;add(new THREE.CylinderGeometry(.015,.006,.25+Math.random()*.4,5),BL,x,-.25-Math.random()*.2,.2,1,1,1,jaw)}
// grietas y pelo
for(let i=0;i<5;i++){const c=add(new THREE.BoxGeometry(.008,.3,.01),BL,(Math.random()-.5)*.6,.8+Math.random()*.2,.25,1,1,1,head);c.rotation.z=(Math.random()-.5)*1.4}
for(let i=0;i<36;i++){const a=Math.random()*Math.PI*1.6-Math.PI*.8;const h=add(new THREE.BoxGeometry(.015,.9+Math.random()*.8,.015),HAIR,Math.sin(a)*.42,.2,-Math.cos(a)*.3-.05,1,1,1,head);h.rotation.z=Math.sin(a)*.15;h.rotation.x=.15}
// cuello y hombros huesudos
add(new THREE.CylinderGeometry(.1,.16,.6,10),SK2,0,-.75,-.1);add(new THREE.SphereGeometry(.5,16,10),SK2,0,-1.3,-.3,1.15,.4,.5);
// manos con dedos larguísimos que se acercan a la pantalla
const hands=[-1,1].map(k=>{const H=new THREE.Group();H.position.set(k*.62,-.4,.5);H.scale.setScalar(1.45);g.add(H);add(new THREE.SphereGeometry(.13,12,8),SK,0,0,0,1,.6,1.2,H);for(let f=0;f<4;f++){const F=new THREE.Group();F.position.set((f-1.5)*.06,0,.12);F.rotation.set(-.3+f*.04,k*(f-1.5)*.18,0);H.add(F);let par=F;for(let s=0;s<3;s++){const j=new THREE.Group();if(s)j.position.z=.17;par.add(j);const ph=add(new THREE.CylinderGeometry(.022,.018,.18,6),SK2,0,0,.09,1,1,1,j);ph.rotation.x=Math.PI/2;if(s==2){const n=add(new THREE.ConeGeometry(.02,.12,5),NAIL,0,0,.22,1,1,1,j);n.rotation.x=Math.PI/2}par=j}}H.rotation.z=k*.4;return H});
const L=new THREE.PointLight('#ff3020',2.2,4);L.position.set(0,-.2,1);g.add(L);const L2=new THREE.PointLight('#ffffff',.8,3);L2.position.set(0,1,1.2);g.add(L2);
g.userData={head,jaw,hands,mouthIn};g.visible=false;return g}
function trJumpscare(){if(trJS&&trJS.visible)return;if(!trJS){trJS=mkTerror();cam.add(trJS)}trJS.position.set(0,-.05,-1.25);trJS.visible=true;trJST=T;trJSdone++;
// grito MUY fuerte
for(let i=0;i<10;i++)setTimeout(()=>{tone(1400+Math.random()*900,200+Math.random()*200,.22,'sawtooth',.18);tone(90,40,.25,'square',.16)},i*55);try{noise(1.2,.5,3000)}catch(e){}shake=2.2;flash=.8;
if(document.body&&document.body.appendChild){const v=document.createElement('div');v.style.cssText='position:fixed;inset:0;z-index:9997;pointer-events:none;background:rgba(120,0,0,.25);box-shadow:inset 0 0 220px 80px rgba(0,0,0,.95)';document.body.appendChild(v);setTimeout(()=>v.remove(),1300)}}
function trJSUpd(dt){if(!trJS||!trJS.visible)return;const t=T-trJST,U=trJS.userData;U.jaw.rotation.x=Math.min(.9,t*5)+Math.sin(t*40)*.06;U.head.rotation.z=Math.sin(t*30)*.05;U.head.position.x=(Math.random()-.5)*.03;trJS.position.z=-1.25+Math.min(.55,t*1.6);U.hands.forEach((H,k)=>{H.position.z=.45+Math.min(.5,t*1.4);H.rotation.x=-Math.min(.6,t*2)});
trJS.traverse(m=>{if(m.userData&&m.userData.eye)m.position.x=m.userData.eye*.19+(Math.random()-.5)*.02});if(t>1.25)trJS.visible=false}
