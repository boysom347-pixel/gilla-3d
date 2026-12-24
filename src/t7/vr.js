/* ---------- 🥽 REALIDAD VIRTUAL (Meta Quest): modo con piernas y modo Gorilla Tag ---------- */
const VR_COLS=[['#52b43a','Verde'],['#ff7eb6','Rosa'],['#9b5de5','Morado'],['#3a8ad8','Azul'],['#e04a4a','Rojo'],['#f08a2a','Naranja'],['#f2d03a','Amarillo'],['#2ec4d6','Cian'],['#8a5a3a','Café'],['#2b2b2b','Negro'],['#e8e8e8','Blanco']];function vrSock(){try{const v=localStorage.getItem('mm_vrsock')||'';if(VR_SOCKS.some(q=>q[0]===v))return v}catch(e){}return ''}
function vrCol(){try{const c=localStorage.getItem('mm_vrcol');if(c&&VR_COLS.some(q=>q[0]===c))return c}catch(e){}return '#52b43a'}
var vrBody=null,vrHeadH=1.6,vrOn=false,vrMode='legs',vrRig=null,vrSess=null,vrPovOld=null,vrYaw=0,vrBtnPrev={},vrHands=[],vrGtY=0,vrVy=0,vrVel={x:0,z:0},vrHud=null,vrHudTx=null,vrHudCv=null,vrHudKey='',vrTurnLock=false,vrGrips=[],vrCtrls=[];
const VR_TMP=new THREE.Vector3(),VR_Q=new THREE.Quaternion();
function vrSupported(){return !!(navigator.xr&&navigator.xr.isSessionSupported)}
// mano de mono peluda para cada control
function vrMkHand(k){const g=new THREE.Group();const F=new THREE.MeshStandardMaterial({color:'#3b3634',roughness:.95}),S=new THREE.MeshStandardMaterial({color:'#5c4f49',roughness:.8}),N=new THREE.MeshStandardMaterial({color:'#1c1715',roughness:.4});
const add=(geo,m,x,y,z,sx,sy,sz,p)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.scale.set(sx||1,sy||1,sz||1);(p||g).add(q);return q};
add(new THREE.SphereGeometry(.05,10,8),S,0,0,-.02,1.15,.55,1.25);// palma
for(let i=0;i<14;i++)add(new THREE.SphereGeometry(.018,6,5),F,(Math.random()-.5)*.09,.022+Math.random()*.01,.02+(Math.random()-.5)*.08,1,.6,1.6);// pelo del dorso
add(new THREE.CylinderGeometry(.04,.034,.14,10),F,0,.0,.1,1,1,1).rotation.x=Math.PI/2;// muñeca peluda
for(let f=0;f<4;f++){const G=new THREE.Group();G.position.set((f-1.5)*.023,0,-.07);g.add(G);let z=0;for(let s=0;s<3;s++){const L=.03-s*.004;add(new THREE.CylinderGeometry(.011,.01,L,6),S,0,-s*.004,z-L/2,1,1,1,G).rotation.x=Math.PI/2;z-=L}add(new THREE.SphereGeometry(.009,6,5),N,0,-.012,z,1,.6,1,G);G.rotation.x=.35}
const th=new THREE.Group();th.position.set(-k*.045,-.005,-.02);th.rotation.set(.2,0,-k*.7);g.add(th);add(new THREE.CylinderGeometry(.012,.011,.05,6),S,0,0,-.025,1,1,1,th).rotation.x=Math.PI/2;
return g}
function vrSetup(){if(vrRig)return;vrRig=new THREE.Group();sc.add(vrRig);R.xr.enabled=true;try{R.xr.setReferenceSpaceType('local-floor')}catch(e){}
for(let i=0;i<2;i++){const gr=R.xr.getControllerGrip(i);vrRig.add(gr);vrGrips.push(gr);const c=R.xr.getController(i);vrRig.add(c);vrCtrls.push(c);
 c.addEventListener('connected',e=>{const hd=e.data&&e.data.handedness;gr.userData.hd=hd;const h=vrMkHand(hd==='left'?-1:1);gr.children.slice().forEach(x=>gr.remove(x));gr.add(h);gr.userData.hand=h});c.addEventListener('disconnected',()=>{gr.userData.hd=null})}
// letrero flotante con mensajes, objetivo y vidas
vrHudCv=document.createElement('canvas');vrHudCv.width=1024;vrHudCv.height=384;vrHudTx=new THREE.CanvasTexture(vrHudCv);vrHud=new THREE.Mesh(new THREE.PlaneGeometry(.9,.34),new THREE.MeshBasicMaterial({map:vrHudTx,transparent:true,depthTest:false}));vrHud.renderOrder=999;vrHud.position.set(0,-.5,-1.2);vrHud.rotation.x=-.42;vrHud.scale.setScalar(.72);cam.add(vrHud);vrHud.visible=false}
function vrHudDraw(){if(!vrHud)return;let cap='',ob='',lv='',mt='',ms='',mb='';try{cap=CAP.textContent||'';ob=$('obj').textContent||'';lv=$('liv').textContent||'';const mv=$('menu').style.display==='flex';if(mv){mt=$('mt').textContent;ms=$('ms').textContent;mb=$('mb').textContent}}catch(e){}
const key=[cap,ob,lv,mt,ms,mb,vrMode].join('|');if(key===vrHudKey)return;vrHudKey=key;const g=vrHudCv.getContext('2d');g.clearRect(0,0,1024,384);g.fillStyle='rgba(10,8,18,.72)';g.beginPath();g.roundRect?g.roundRect(8,8,1008,368,28):g.rect(8,8,1008,368);g.fill();g.textAlign='center';
const wrap=(t,y,size,col,maxL)=>{g.font='bold '+size+'px system-ui';g.fillStyle=col;const words=String(t).split(' ');let line='',n=0;for(const w of words){const tl=line?line+' '+w:w;if(g.measureText(tl).width>960&&line){g.fillText(line,512,y);y+=size*1.15;line=w;if(++n>=maxL)return y}else line=tl}if(line){g.fillText(line,512,y);y+=size*1.15}return y};
if(mt){let y=wrap(mt,70,46,'#ffd060',2);y=wrap(ms.replace(/\n+/g,' · '),y+6,28,'#fff',4);wrap('A: '+mb+'      Y: salir de VR',350,30,'#7fe0ff',1)}
else{let y=48;if(lv){g.font='bold 30px system-ui';g.fillStyle='#ff8080';g.textAlign='right';g.fillText(lv,1000,48);g.textAlign='center'}if(ob)y=wrap('🎯 '+ob,96,30,'#ffd060',3);if(cap)wrap(cap,Math.max(y+10,200),36,'#fff',3);g.font='22px system-ui';g.fillStyle='#9ab';g.fillText(vrMode==='gorilla'?'🦍 Brazos: muévete empujando el piso · Y: salir':'🦵 Joystick: caminar · Y: salir',512,362)}
vrHudTx.needsUpdate=true}
async function vrStart(m){vrMode=m||'legs';if(!vrSupported()){toast('🥽 Ábrelo en el navegador de tus Meta Quest',3);return}
let ok=false;try{ok=await navigator.xr.isSessionSupported('immersive-vr')}catch(e){}if(!ok){toast('🥽 Este navegador no tiene VR. Ábrelo en tus Meta Quest.',3);return}
vrSetup();try{const s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor']});vrSess=s;await R.xr.setSession(s);
 s.addEventListener('end',vrEnd);vrOn=true;vrPovOld=pov;pov=true;vrRig.add(cam);vrYaw=pyaw-Math.PI/2;vrGtY=0;vrVy=0;vrVel={x:0,z:0};vrEyeMax=1.45;vrRunHeld=false;vrHud.visible=true;vrHudKey='';
 R.setAnimationLoop((t,f)=>loop(t,f||true));toast(vrMode==='gorilla'?'🦍 ¡Modo Gorilla Tag!':'🦵 ¡Modo VR con piernas!',2.5)}catch(e){toast('🥽 No se pudo entrar a VR',2.5);console.log('VR ERR',e&&e.message)}}
function vrEnd(){if(!vrOn)return;vrOn=false;try{if(vrBody)vrBody.g.visible=false}catch(e){}vrSess=null;try{R.setAnimationLoop(null)}catch(e){}sc.add(cam);cam.position.set(0,1.6,0);cam.rotation.set(0,0,0);if(vrHud)vrHud.visible=false;if(vrPovOld!==null)pov=vrPovOld;try{if(me&&me.g)me.g.visible=true}catch(e){}try{rs()}catch(e){}last=performance.now()}
function vrExit(){try{if(vrSess)vrSess.end()}catch(e){vrEnd()}}
function vrPads(){const o={};try{(vrSess&&vrSess.inputSources||[]).forEach(s=>{if(s.gamepad&&s.handedness)o[s.handedness]=s.gamepad})}catch(e){}return o}
function vrPress(id,on,fn){const was=vrBtnPrev[id];vrBtnPrev[id]=on;if(on&&!was){try{fn()}catch(e){}}}
function vrUpd(dt){if(!vrOn||!me)return;const P=vrPads(),L=P.left,Rr=P.right;const ax=(g,i)=>g&&g.axes&&g.axes.length>i?g.axes[i]:0,bt=(g,i)=>!!(g&&g.buttons&&g.buttons[i]&&g.buttons[i].pressed);
const menuV=(()=>{try{return $('menu').style.display==='flex'}catch(e){return false}})();
// botones
vrPress('Y',bt(L,5),()=>vrExit());
if(menuV){vrPress('A',bt(Rr,4),()=>{try{$('mb').click()}catch(e){}});return}
vrPress('A',bt(Rr,4),()=>doDodge());vrPress('B',bt(Rr,5),()=>{const n=nearNPC();if(n)follow(n)});
vrPress('RT',bt(Rr,0),()=>{try{doPunch()}catch(e){}try{fphPunch()}catch(e){}});vrGripBtn('right',bt(Rr,1),()=>act());
const lt=bt(L,0);vrPress('LT',lt,()=>doBlock());blkHeld=lt;
vrGripBtn('left',bt(L,1),()=>{if((mode==='monstruo'||s8b)&&!over){crouch=!crouch;if(crouch)sprintT=0}});try{vrHandsUpd(dt)}catch(e){if(!window.__vhE){window.__vhE=1;console.log('VRH ERR',e&&e.message)}}vrPress('X',bt(L,4),()=>{try{if(s8b&&typeof s8bRunOn!=='undefined'){s8bRunOn=!s8bRunOn}else doSprint()}catch(e){}});
// girar a saltos con el joystick derecho
const rx=ax(Rr,2);if(Math.abs(rx)>.7){if(!vrTurnLock){vrTurnLock=true;vrYaw-=Math.sign(rx)*Math.PI/6}}else if(Math.abs(rx)<.3)vrTurnLock=false;
// la cabeza manda hacia dónde vas
try{const xc=R.xr.getCamera(cam);xc.matrixWorld.decompose(VR_TMP,VR_Q,new THREE.Vector3());const fw=new THREE.Vector3(0,0,-1).applyQuaternion(VR_Q);pyaw=Math.atan2(-fw.z,fw.x);ppitch=0}catch(e){}
if(vrMode==='legs'){vrRunHeld=bt(L,3)||bt(Rr,3);input.jx=ax(L,2);input.jy=-ax(L,3);if(Math.hypot(input.jx,input.jy)<.15){input.jx=input.jy=0}}
else{input.jx=input.jy=0;vrGorilla(dt)}}
// 🦍 empujar el piso con los brazos para moverte y aventarte
const VR_GT_DROP=.55;var vrRunHeld=false,vrEyeMax=1.45,vrK=1;
const VR_SIZES=[['n','Mono y medio'],['g','Grande'],['x','Gigante']],VR_SZH={n:2.8,g:3.6,x:4.6};
function vrSize(){try{const v=localStorage.getItem('mm_vrsize');if(VR_SZH[v])return v}catch(e){}return'g'}
function vrLegK(){if(typeof s9a!=='undefined'&&s9a)return Math.max(.85,Math.min(1.6,1.62/Math.max(1,vrEyeMax)));return Math.max(1.3,Math.min(3.4,VR_SZH[vrSize()]/Math.max(1.1,vrEyeMax)))}
try{const __sm=s8aSpdMul;s8aSpdMul=function(){return __sm()*(typeof vrOn!=='undefined'&&vrOn&&vrRunHeld&&vrMode==='legs'?1.65:1)}}catch(e){}
function vrGtTouch(wx,wy,wz,floor,Q){if(wy<floor+.05)return'f';try{if(Q&&inW(Q.x,Q.z)&&!inW(wx,wz))return'w'}catch(e){}return''}
function vrGorilla(dt){const Q=PL();if(!Q||over||cineCam)return;vrRig.updateMatrixWorld(true);const floor=(Q.fy||0);let mx=0,mz=0,my=0,n=0;const c=Math.cos(vrYaw),s=Math.sin(vrYaw);
vrGrips.forEach(gr=>{const U=gr.userData;if(!U.hd)return;const lp=gr.position;
 // mano en el mundo: el rig está más abajo (eres un mono chiquito) y sube cuando saltas
 const wx=vrRig.position.x+(lp.x*c+lp.z*s),wy=vrRig.position.y+lp.y,wz=vrRig.position.z+(-lp.x*s+lp.z*c);
 const t=vrGtTouch(wx,wy,wz,floor,Q);const prev=U.prev;
 if(t&&prev&&U.touch){const dx=lp.x-prev.x,dy=lp.y-prev.y,dz=lp.z-prev.z;mx+=-(dx*c+dz*s);mz+=-(-dx*s+dz*c);my+=-dy;n++}
 U.prev={x:lp.x,y:lp.y,z:lp.z};U.touch=!!t;U.tk=t;if(t&&!U.wasT){try{tone(t==='w'?150:110,80,.05,'square',.05)}catch(e){}U.buzz=1}U.wasT=!!t});
if(n){mx/=n;mz/=n;my/=n;const ox=Q.x,oz=Q.z;Q.x+=mx;Q.z+=mz;try{obstacles(Q);moveClamp(Q,ox,oz)}catch(e){}
 vrGtY=Math.max(0,Math.min(3.2,vrGtY+my));const k=Math.min(1,dt*14);vrVel.x+=(mx/dt-vrVel.x)*k;vrVel.z+=(mz/dt-vrVel.z)*k;vrVy+=(my/dt-vrVy)*k;Q.walking=Math.hypot(mx,mz)/dt>.4}
else{// en el aire o soltaste: sigues volando con el impulso (como Gorilla Tag)
 const sp=Math.hypot(vrVel.x,vrVel.z);if(sp>8.5){vrVel.x*=8.5/sp;vrVel.z*=8.5/sp}if(vrVy>7)vrVy=7;
 if(vrGtY>0||vrVy>0){vrVy-=9.8*dt;vrGtY+=vrVy*dt;if(vrGtY<=0){vrGtY=0;vrVy=0;vrVel.x*=.55;vrVel.z*=.55}}else{vrVy=0;const d=Math.exp(-5*dt);vrVel.x*=d;vrVel.z*=d}
 const ox=Q.x,oz=Q.z;Q.x+=vrVel.x*dt;Q.z+=vrVel.z*dt;try{obstacles(Q);moveClamp(Q,ox,oz)}catch(e){}if(Math.abs(Q.x-ox-vrVel.x*dt)>.01||Math.abs(Q.z-oz-vrVel.z*dt)>.01){vrVel.x*=.3;vrVel.z*=.3}Q.walking=sp>.4}
// vibración cuando tocas algo
try{const P=vrSess&&vrSess.inputSources;(P||[]).forEach(src=>{const g=src.gamepad,gr=vrGrips.find(q=>q.userData.hd===src.handedness);if(g&&gr&&gr.userData.buzz){gr.userData.buzz=0;const h=g.hapticActuators&&g.hapticActuators[0];if(h&&h.pulse)h.pulse(.35,40)}})}catch(e){}}
// antes de dibujar: el rig va donde está tu mono
function vrPre(){const Q=PL();if(!Q)return;vrK=vrMode==='legs'?vrLegK():1;vrRig.scale.setScalar(vrK);vrRig.position.set(Q.x,(Q.fy||0)+(vrMode==='gorilla'?vrGtY-VR_GT_DROP:0),Q.z);vrRig.rotation.set(0,vrYaw,0);try{handsG.visible=false}catch(e){}
try{if(me&&me.g){if((vrMode==='legs'||vrMode==='gorilla')&&Q===me){me.g.visible=false;if(vrBody&&vrBody.key!==vrCol()+'|'+vrSock()){try{sc.remove(vrBody.g)}catch(e){}vrBody=null}if(!vrBody){vrBody=mkVRBody(vrCol(),vrSock());sc.add(vrBody.g)}vrBody.g.visible=true;
 const xc=R.xr.getCamera(cam);const hp=new THREE.Vector3().setFromMatrixPosition(xc.matrixWorld);const gm=vrMode==='gorilla';const fl=gm?Math.max((Q.fy||0)+vrGtY,hp.y-1.05):(Q.fy||0),f={x:Math.cos(pyaw),z:-Math.sin(pyaw)};
 const k0=gm?1:vrK;vrBody.g.scale.setScalar(k0);vrBody.g.position.set(hp.x-f.x*.12*k0,fl,hp.z-f.z*.12*k0);vrBody.g.rotation.set(0,pyaw,0);vrBody.g.updateMatrixWorld(true);const H=[null,null];
 vrGrips.forEach(gr=>{const hd=gr.userData&&gr.userData.hd;if(!hd)return;if(gr.userData.hand)gr.userData.hand.visible=false;H[hd==='left'?0:1]=vrBody.g.worldToLocal(gr.getWorldPosition(new THREE.Vector3()))});
 const kk=gm?1:vrK;vrBody.g.scale.setScalar(kk);if(!gm){const raw=(hp.y-vrRig.position.y)/vrK;if(raw>vrEyeMax&&raw<2.2)vrEyeMax=raw}vrHeadH=(hp.y-fl)/kk;vrBodyPose(vrBody,{hands:H,headH:gm?Math.max(1.05,vrHeadH):vrHeadH,wx:Q.x,wz:Q.z,dt:1/72,showHead:false});vrBody.legs.forEach(L=>[L.th,L.sh,L.kn,L.hp,L.ft,L.s1,L.s2,L.s3].forEach(m=>{if(m)m.visible=!gm}))}
 else{if(vrBody)vrBody.g.visible=false;if(Q===me){me.g.visible=false;vrGrips.forEach(gr=>{if(gr.userData.hand)gr.userData.hand.visible=true})}}}}catch(e){}
vrHudDraw()}
try{const __R1=R.render.bind(R);R.render=function(s,c){if(vrOn&&c===cam){try{vrPre()}catch(e){}}return __R1(s,c)}}catch(e){}
// botón 🥽 en el menú
setTimeout(function vrBtn(){if(!document.getElementById)return;const r=document.getElementById('nmRun');if(!r){setTimeout(vrBtn,700);return}if(document.getElementById('nmVR'))return;const b=document.createElement('button');b.className='nb cA';b.id='nmVR';b.innerHTML='🥽 Realidad virtual<small>Meta Quest</small>';b.onclick=()=>vrPanel();const t=document.getElementById('nmTut')||document.getElementById('nmMp')||r;t.insertAdjacentElement('afterend',b)},1100);
function vrPanel(){let P=document.getElementById('vrP');if(P){P.style.display='flex';return}P=document.createElement('div');P.id='vrP';P.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.82);display:flex;align-items:center;justify-content:center;padding:14px;font-family:system-ui';
const B='display:block;width:100%;font-size:18px;padding:14px;margin:8px 0;border-radius:14px;border:0;font-weight:800;color:#fff';
P.innerHTML='<div style="max-width:380px;width:100%;background:#16122a;border:3px solid #7fe0ff;border-radius:18px;padding:18px;color:#fff;text-align:center"><div style="font:900 24px system-ui;color:#7fe0ff">🥽 Realidad virtual</div><div style="font-size:14px;opacity:.8;margin:6px 0 10px">Ponte los lentes, abre este link en el navegador del Quest y elige un modo. Si no estás en un capítulo, entra al capítulo de tu partida.</div><div style="font-weight:800;margin:4px 0">🎨 Color de tu mono</div><div id="vrC" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:6px"></div><div style="font-weight:800;margin:4px 0">📏 Tamaño (modo con piernas)</div><div id="vrZ" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:6px"></div><div style="font-weight:800;margin:4px 0">🧦 Medias</div><div id="vrS" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:6px"></div><button id="vrL" style="'+B+';background:#3a6ad8">🦵 VR con piernas<br><small style="font-weight:400">joystick para caminar · ves tu cuerpo</small></button><button id="vrG" style="'+B+';background:#8a50d0">🦍 Estilo Gorilla Tag<br><small style="font-weight:400">te mueves empujando el piso con los brazos</small></button><div style="font-size:13px;opacity:.75;text-align:left;margin-top:8px;line-height:1.4">🎮 Gatillo derecho: pegar · Grip derecho: hablar · A: esquivar · B: ¡sígueme! · Gatillo izquierdo: bloquear · Grip izquierdo: agacharse · X: correr · Joystick derecho: girar · Y: salir de VR</div><button id="vrX" style="'+B+';background:#555">Cerrar</button></div>';
document.body.appendChild(P);const go=m=>{P.style.display='none';let inG=false;try{inG=mpInGame()}catch(e){}if(!inG){try{startGame()}catch(e){}}vrStart(m)};
const drawC=()=>{const box=document.getElementById('vrC');box.innerHTML='';VR_COLS.forEach(([c,n])=>{const b=document.createElement('button');b.title=n;b.style.cssText='width:38px;height:38px;border-radius:50%;background:'+c+';border:'+(vrCol()===c?'4px solid #fff':'2px solid #444');b.onclick=()=>{try{localStorage.setItem('mm_vrcol',c)}catch(e){}drawC();toast('🎨 Tu mono ahora es '+n.toLowerCase(),1.2)};box.appendChild(b)})};drawC();const drawZ=()=>{const box=document.getElementById('vrZ');if(!box)return;box.innerHTML='';VR_SIZES.forEach(([v,n])=>{const b=document.createElement('button');b.textContent=n;b.style.cssText='padding:8px 10px;border-radius:12px;font-weight:700;color:#fff;background:'+(vrSize()===v?'#3a6aff':'#333')+';border:0';b.onclick=()=>{try{localStorage.setItem('mm_vrsize',v)}catch(e){}drawZ();toast('📏 Tamaño: '+n,1.2)};box.appendChild(b)})};drawZ();const drawS=()=>{const box=document.getElementById('vrS');box.innerHTML='';VR_SOCKS.forEach(([v,n])=>{const b=document.createElement('button');b.textContent=n;b.style.cssText='padding:8px 10px;border-radius:12px;font-weight:700;color:#fff;background:'+(vrSock()===v?'#3a6aff':'#333')+';border:0';b.onclick=()=>{try{localStorage.setItem('mm_vrsock',v)}catch(e){}drawS();toast(v?'🧦 Medias '+n.toLowerCase():'🧦 Sin medias',1.2)};box.appendChild(b)})};drawS();document.getElementById('vrL').onclick=()=>go('legs');document.getElementById('vrG').onclick=()=>go('gorilla');document.getElementById('vrX').onclick=()=>{P.style.display='none'}}
// botón 🥽 dentro del juego (arriba a la izquierda)
setInterval(()=>{try{if(!document.createElement)return;let b=document.getElementById('vrIn');if(!b){b=document.createElement('div');b.id='vrIn';b.textContent='🥽 VR';b.style.cssText='position:fixed;left:8px;top:120px;z-index:9989;background:rgba(30,30,60,.75);color:#fff;font:bold 13px system-ui;padding:6px 9px;border-radius:12px;display:none';b.onclick=()=>vrPanel();document.body.appendChild(b)}let menu=true;try{menu=$('menu').style.display==='flex'}catch(e){}b.style.display=(!vrOn&&me&&!menu&&vrSupported())?'block':'none'}catch(e){}},800);
// 🦵 piernas para el mono (en VR con piernas; tu amigo también las ve)
function vrMkLegs(c){if(!c||!c.g||c.__legs)return;const g=new THREE.Group();const mt=new THREE.MeshStandardMaterial({color:c.col||'#52b43a',roughness:.92}),dk=new THREE.MeshStandardMaterial({color:'#2e2a28',roughness:.8});
const L=[-1,1].map(k=>{const hip=new THREE.Group();hip.position.set(-.02,.5,k*.19);g.add(hip);hip.add(new THREE.Mesh(new THREE.SphereGeometry(.19,14,12),mt));const th=new THREE.Mesh(new THREE.CylinderGeometry(.18,.12,.58,16),mt);th.position.y=-.29;hip.add(th);
const kn=new THREE.Group();kn.position.y=-.58;hip.add(kn);kn.add(new THREE.Mesh(new THREE.SphereGeometry(.125,12,10),mt));const sh=new THREE.Mesh(new THREE.CylinderGeometry(.115,.08,.52,14),mt);sh.position.y=-.26;kn.add(sh);
const an=new THREE.Group();an.position.y=-.52;kn.add(an);an.add(new THREE.Mesh(new THREE.SphereGeometry(.08,10,8),dk));const ft=new THREE.Mesh(new THREE.SphereGeometry(.11,12,8),dk);ft.scale.set(1.9,.55,1.05);ft.position.set(.1,-.05,0);an.add(ft);
for(let t=0;t<3;t++){const to=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),dk);to.position.set(.3,-.06,(t-1)*.05);an.add(to)}return{hip,kn,an}});
c.g.add(g);c.__legs={g,L,ph:0,lx:c.x,lz:c.z,lift:.64}}
function vrLegsAnim(c,dt){const Lg=c.__legs;if(!Lg)return;const d=Math.hypot(c.x-Lg.lx,c.z-Lg.lz);Lg.lx=c.x;Lg.lz=c.z;const mv=dt>0&&d/dt>.3&&d<1;if(mv)Lg.ph+=d*5.5;const a=mv?1:0;Lg.amp=(Lg.amp||0)+(a-(Lg.amp||0))*Math.min(1,dt*8);
Lg.L.forEach((l,i)=>{const s=Math.sin(Lg.ph+(i?Math.PI:0));l.hip.rotation.z=s*.6*Lg.amp;l.kn.rotation.z=-Math.max(0,-Math.cos(Lg.ph+(i?Math.PI:0)))*.9*Lg.amp;l.an.rotation.z=-l.hip.rotation.z*.5-l.kn.rotation.z*.3})}
function vrLegsOff(c){if(c&&c.__legs){try{c.g.remove(c.__legs.g)}catch(e){}c.__legs=null}}
// 🔭 en el Observatorio: el mono con piernas del modo VR
try{const __obC=obsBuildCat;obsBuildCat=function(){const was=obsCat.length;const r=__obC.apply(this,arguments);if(!was&&!obsCat.some(q=>q.n==='El Piñatón'))obsCat.push({g:'🎉 EL CUMPLEAÑOS DE KIKO',n:'El Piñatón',d:'La piñata del cumpleaños de Kiko: cuando se fue la luz, creció y cobró vida. Kiko lo controlaba con su consola',f:()=>{const M=mkPinaton();sc.add(M.g);M.g.scale.setScalar(.8);const o={g:M.g,x:0,z:0,lx:0,lz:0,yaw:0,tyaw:0};return{o,pose:(c,dt)=>{M.x=c.x;M.z=c.z;M.yaw=c.yaw;M.walking=Math.hypot(c.x-(c.lx||c.x),c.z-(c.lz||c.z))>.0005;s8cMonPose(M,dt)}}}});if(!was&&!obsCat.some(q=>q.n==='Kiko')){const K={g:'🐒 LOS MONOS',n:'Kiko',d:'Un mono rosa al que le gustan los chicos. Su pin de arcoíris lo trae siempre en el pecho, pero ahorita lo único que le importa es sobrevivir',f:()=>{const c=mkCharP('#ff7eb6',0,0,'mk');try{const P=new THREE.Group();['#e40303','#ff8c00','#ffed00','#008026','#004dff','#750787'].forEach((h,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.02,.022,.15),new THREE.MeshStandardMaterial({color:h,roughness:.6}));m.position.y=.055-i*.022;P.add(m)});const rim=new THREE.Mesh(new THREE.BoxGeometry(.012,.15,.17),new THREE.MeshStandardMaterial({color:'#f2f2f2',metalness:.5,roughness:.3}));rim.position.x=-.008;P.add(rim);P.position.set(.4,.36,-.2);P.rotation.y=-.35;c.body.add(P);c.pin=P}catch(e){}return{o:c,pose}}};let li=-1;obsCat.forEach((q,i)=>{if(q.g==='🐒 LOS MONOS')li=i});if(li>=0)obsCat.splice(li+1,0,K);else obsCat.push(K)}if(!was&&!obsCat.some(q=>q.n==='El mono VR'))obsCat.push({g:'🥽 REALIDAD VIRTUAL',n:'El mono VR',d:'Tu cuerpo en el modo VR con piernas: piernas largas, brazos con codos que siguen tus manos y cola',f:()=>{const B=mkVRBody(vrCol(),vrSock());sc.add(B.g);const o={g:B.g,x:0,z:0,lx:0,lz:0,yaw:0,tyaw:0};return{o,pose:(c,dt)=>{c.g.position.set(c.x,0,c.z);c.g.rotation.y=c.yaw;vrBodyPose(B,{wx:c.x,wz:c.z,dt,showHead:true})}}}});return r}}catch(e){}
// 🦾 brazos estilo Bonelab: los brazos del mono llegan a donde están tus manos (con codos)
function vrArmIK(c,H){if(!c||!c.arms)return;const sh=new THREE.Vector3(),el=new THREE.Vector3(),hp=new THREE.Vector3();
c.arms.forEach((A,i)=>{const k=i?1:-1,q=H[i];if(!q||!A||(A.st&&A.st.visible))return;sh.set(0,1.25,k*.45);hp.set(q.x,q.y,q.z);const d=hp.distanceTo(sh),mx=1.15;if(d>mx)hp.sub(sh).multiplyScalar(mx/d).add(sh);
const dd=Math.min(d,mx);el.copy(sh).lerp(hp,.5);const bend=Math.sqrt(Math.max(0,(mx/2)*(mx/2)-(dd/2)*(dd/2)));el.y-=bend*.8;el.z+=k*bend*.6;el.x-=bend*.2;
A.hand.position.copy(hp);A.hand.rotation.set(0,0,0);if(A.el)A.el.position.copy(el);try{link(A.up,sh,el);link(A.fo,el,hp)}catch(e){}})}
function vrUpright(c){try{if(c.body){c.body.rotation.z=0;c.body.rotation.x=0}if(c.hdG)c.hdG.position.x=0}catch(e){}}

/* ---------- ✊ manos de verdad: golpear con el brazo y agarrar cosas (como Bonelab) ---------- */
var vrPow=1,vrHeldBy={left:null,right:null},vrHS={left:null,right:null},vrPunchCd={left:0,right:0};
function vrGripOf(hd){return vrGrips.find(g=>g.userData&&g.userData.hd===hd)}
function vrGrabCands(){const L=[];try{if(typeof s8c!=='undefined'&&s8c&&typeof s8cProps!=='undefined')s8cProps.forEach(p=>{if(p.m.visible&&p.m.parent)L.push(p)})}catch(e){}return L}
function vrHandW(hd){const g=vrGripOf(hd);if(!g)return null;return g.getWorldPosition(new THREE.Vector3())}
function vrGripBtn(hd,on,fallback){const id=hd==='left'?'LG':'RG';const was=vrBtnPrev[id];vrBtnPrev[id]=on;
 if(on&&!was){const H=vrHandW(hd);let best=null,bd=1e9;if(H)vrGrabCands().forEach(p=>{if(p.held)return;const d=H.distanceTo(p.m.position);if(d<(p.r||.3)+.28*Math.max(1,vrK||1)&&d<bd){bd=d;best=p}});
  if(best){best.held=hd;best.hit=false;vrHeldBy[hd]=best;best.vx=best.vy=best.vz=0;try{tone(700,500,.06,'sine',.04)}catch(e){}vrBuzz(hd,.4,30);return}try{fallback()}catch(e){}}
 if(!on&&was){const p=vrHeldBy[hd];if(p){vrHeldBy[hd]=null;p.held=null;const S=vrHS[hd];if(S){p.vx=S.vx*1.15;p.vy=S.vy*1.15;p.vz=S.vz*1.15}p.fly=true;p.flyT=T;const sp=Math.hypot(p.vx,p.vy,p.vz);if(sp>2.5)try{tone(300,180,.12,'sine',.04)}catch(e){}}}}
function vrBuzz(hd,a,ms){try{(vrSess&&vrSess.inputSources||[]).forEach(src=>{if(src.handedness!==hd)return;const h=src.gamepad&&src.gamepad.hapticActuators&&src.gamepad.hapticActuators[0];if(h&&h.pulse)h.pulse(a,ms)})}catch(e){}}
function vrHandsUpd(dt){if(!vrRig||dt<=0)return;vrRig.updateMatrixWorld(true);
 ['left','right'].forEach(hd=>{const g=vrGripOf(hd);if(!g)return;const W=g.getWorldPosition(new THREE.Vector3());const lp=g.position;const S=vrHS[hd]||(vrHS[hd]={x:W.x,y:W.y,z:W.z,lx:lp.x,ly:lp.y,lz:lp.z,vx:0,vy:0,vz:0,ls:0});
  const k=Math.min(1,dt*18);S.vx+=((W.x-S.x)/dt-S.vx)*k;S.vy+=((W.y-S.y)/dt-S.vy)*k;S.vz+=((W.z-S.z)/dt-S.vz)*k;
  // velocidad del brazo (sin contar que caminas): en el espacio de tu cuerpo
  const ls=Math.hypot(lp.x-S.lx,lp.y-S.ly,lp.z-S.lz)/dt*(vrK||1);S.ls+=(ls-S.ls)*Math.min(1,dt*20);
  S.x=W.x;S.y=W.y;S.z=W.z;S.lx=lp.x;S.ly=lp.y;S.lz=lp.z;
  const p=vrHeldBy[hd];if(p){p.m.position.copy(W);try{g.getWorldQuaternion(p.m.quaternion)}catch(e){}}
  // 👊 golpe de verdad: mueve el brazo rápido (solo en el modo con piernas)
  else if(vrMode==='legs'&&S.ls>3.1&&T>vrPunchCd[hd]&&!cineCam&&!over){vrPunchCd[hd]=T+.4;vrPow=Math.max(1,Math.min(2.6,S.ls/3.1));const pc=typeof punchCd!=='undefined'?punchCd:0;try{punchCd=0}catch(e){}let hit=0;try{const before=(typeof s8cKiko!=='undefined'&&s8cKiko)?s8cKiko.hp:null;doPunch();if(before!==null&&s8cKiko&&s8cKiko.hp<before)hit=1}catch(e){}
   vrBuzz(hd,Math.min(1,.3+vrPow*.25),hit?70:25);if(vrPow>1.8&&hit){shake=Math.max(shake,.5);toast('💥 ¡GOLPE FUERTE! x'+vrPow.toFixed(1),.8)}vrPow=1}});
 vrPropsUpd(dt)}
function vrPropsUpd(dt){const L=vrGrabCands();L.forEach(p=>{if(p.held||!p.fly)return;const m=p.m.position;
 if(p.kind==='balloon'){p.vy+=(.7-p.vy)*Math.min(1,dt*1.5);p.vx*=Math.exp(-1.5*dt);p.vz*=Math.exp(-1.5*dt)}else p.vy-=9.8*dt;
 let nx=m.x+p.vx*dt,nz=m.z+p.vz*dt,ny=m.y+p.vy*dt;
 const ok=(x,z)=>{try{return typeof s8cOK!=='function'||s8cOK(x,z)}catch(e){return true}};
 if(!ok(nx,m.z)){nx=m.x;p.vx*=-.35}if(!ok(m.x,nz)){nz=m.z;p.vz*=-.35}
 const fl=p.h||.2,top=p.top||3.5;if(ny<fl){ny=fl;if(Math.abs(p.vy)>1.2){p.vy*=-.35;try{tone(160,120,.05,'square',.03)}catch(e){}}else p.vy=0;p.vx*=.82;p.vz*=.82}if(ny>top){ny=top;p.vy=0}
 m.set(nx,ny,nz);if(p.kind!=='balloon'){p.m.rotation.x+=p.vz*dt*2;p.m.rotation.z-=p.vx*dt*2}
 const sp=Math.hypot(p.vx,p.vy,p.vz);
 if(!p.hit&&sp>3){try{const M=s8cMon;if(M&&M.g.visible&&!M.hang&&!M.dead&&Math.hypot(M.x-m.x,M.z-m.z)<1.5){p.hit=true;M.stun=T+1.8;shake=.5;try{crash()}catch(e){}toast('🎁 ¡Le aventaste algo al Piñatón! Quedó atontado',1.4);p.vx*=-.3;p.vz*=-.3}
  const K=s8cKiko;if(K&&s8cPh===6&&!K.down&&Math.hypot(K.c.x-m.x,K.c.z-m.z)<1.2){p.hit=true;if(s8cMinisAlive&&s8cMinisAlive()){toast('🛡 Las mini piñatas lo protegen',1)}else{K.hp=Math.max(0,K.hp-7);K.stun=T+.6;blood(K.c.x,1.3,K.c.z,6,'#070707',.07,1.2);toast('🎯 ¡Le diste a Kiko!',1);if(K.hp<=0){K.hp=1}}p.vx*=-.3;p.vz*=-.3}
  if(typeof s8cMinis!=='undefined')s8cMinis.forEach(mm=>{if(!mm.dead&&Math.hypot(mm.x-m.x,mm.z-m.z)<1){p.hit=true;mm.dead=true;mm.g.visible=false;for(let q=0;q<20;q++)s8cSpark(mm.x,.8,mm.z,['#ff4fa0','#ffd23f','#3ad1ff'][q%3]);toast('🎉 ¡Rompiste una mini piñata de un aventón!',1.2)}})}catch(e){}}
 if(sp<.05&&ny<=fl+.001&&p.kind!=='balloon')p.fly=false})}
