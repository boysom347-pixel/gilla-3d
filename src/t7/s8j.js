/* ---------- TEMPORADA 8 · capítulo 9: EL ORIGEN (la cueva del corazón) ---------- */
var TX17=50000,s8j=false,s8jGo=false,s8jG=null,s8jHid=[],s8jPh=0,s8jTeam=[],s8jTrail=[],s8jTrT=0,s8jBlobs=[],s8jBoss=null,s8jHeart=null,s8jLampT=0,s8jL={},s8jPov0=true,s8jGone=false,s8jAns='',s8jUI=null,s8jTries=0,s8jFx=[],s8jWave=0;
const S8J_C=[55,0],S8J_CR=16;
function s8jOK(x,z){const lx=x-TX17;if(typeof modFly!=='undefined'&&modFly)return lx>-5&&lx<80&&Math.abs(z)<25;const m=.35;
if(lx>0+m&&lx<41&&Math.abs(z)<2.5-m)return true;const d=Math.hypot(lx-S8J_C[0],z-S8J_C[1]);if(d<S8J_CR-m&&d>3.4)return true;if(lx>38&&lx<42&&Math.abs(z)<2.4)return true;return false}
/* ---------- la cueva y el corazón ---------- */
function s8jBuild(){const G=new THREE.Group();G.position.x=TX17;
const rockT=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#2a2622';x.fillRect(0,0,w,h);for(let i=0;i<300;i++){x.fillStyle=['#36302a','#201c18','#3e3730'][i%3];x.beginPath();x.arc(Math.random()*w,Math.random()*h,2+Math.random()*5,0,6.3);x.fill()}x.strokeStyle='#050505';x.lineWidth=3;for(let i=0;i<4;i++){x.beginPath();x.moveTo(Math.random()*w,0);for(let k=0;k<6;k++)x.lineTo(Math.random()*w,k*26);x.stroke()}});if(rockT)rockT.repeat.set(6,2);
const RK=s8cMat('#2a2622',{map:rockT,roughness:1}),RK2=s8cMat('#221e1a',{roughness:1}),VEIN=new THREE.MeshBasicMaterial({color:'#1a0006'});
// túnel
const fl=new THREE.Mesh(new THREE.PlaneGeometry(42,5),RK);fl.rotation.x=-Math.PI/2;fl.position.set(20.5,0,0);G.add(fl);
for(let i=0;i<22;i++){const x=1+i*1.9;[-1,1].forEach(k=>{const r=s8cSph(G,1.1+Math.random()*.5,RK2,x,1.2+Math.random()*.6,k*(3.2+Math.random()*.4),1,1.6,1)});const tp=s8cSph(G,1.8,RK2,x,4.2,0,1,.6,1.6)}
for(let i=0;i<14;i++){const st=new THREE.Mesh(new THREE.ConeGeometry(.15+Math.random()*.2,.8+Math.random()*1.2,6),RK2);st.rotation.x=Math.PI;st.position.set(2+i*2.8,3.3,(Math.random()-.5)*3);G.add(st)}
// venas negras que laten (van hacia el corazón)
const veins=[];for(let i=0;i<10;i++){const v=new THREE.Mesh(new THREE.BoxGeometry(40,.05,.12),VEIN);v.position.set(20,.03,(i-4.5)*.45);v.rotation.y=(Math.random()-.5)*.05;G.add(v);veins.push(v)}
// caverna
const cf=new THREE.Mesh(new THREE.CircleGeometry(S8J_CR+2,40),RK);cf.rotation.x=-Math.PI/2;cf.position.set(S8J_C[0],0,0);G.add(cf);
for(let i=0;i<34;i++){const a=i/34*6.283;if(Math.abs(Math.atan2(Math.sin(a),Math.cos(a))-Math.PI)<.18)continue;const r=S8J_CR+1.2;s8cSph(G,2.4+Math.random()*1.2,RK2,S8J_C[0]+Math.cos(a)*r,2+Math.random()*2,Math.sin(a)*r,1,2.2,1)}
const dome=new THREE.Mesh(new THREE.SphereGeometry(S8J_CR+3,24,12,0,6.283,0,1.4),s8cMat('#1a1714',{side:THREE.BackSide,roughness:1}));dome.position.set(S8J_C[0],-1,0);dome.scale.y=.55;G.add(dome);
for(let i=0;i<30;i++){const a=Math.random()*6.283,r=Math.random()*S8J_CR;const st=new THREE.Mesh(new THREE.ConeGeometry(.2+Math.random()*.4,1.5+Math.random()*2.5,6),RK2);st.rotation.x=Math.PI;st.position.set(S8J_C[0]+Math.cos(a)*r,8-Math.random()*1.5,Math.sin(a)*r);G.add(st)}
// charcos negros
for(let i=0;i<7;i++){const a=i/7*6.283+.3,r=8+Math.random()*5;const p=new THREE.Mesh(new THREE.CircleGeometry(1+Math.random()*1.4,18),new THREE.MeshStandardMaterial({color:'#030304',roughness:.05,metalness:.6}));p.rotation.x=-Math.PI/2;p.position.set(S8J_C[0]+Math.cos(a)*r,.02,Math.sin(a)*r);G.add(p)}
// el CORAZÓN de la sangre negra
const H=new THREE.Group();H.position.set(S8J_C[0],0,0);G.add(H);const HB=new THREE.MeshStandardMaterial({color:'#120206',roughness:.15,metalness:.3,emissive:'#300008'});
for(let i=0;i<12;i++){const a=i/12*6.283;const rt=new THREE.Group();rt.rotation.y=-a;H.add(rt);for(let j=0;j<6;j++){const s=s8cSph(rt,.32-j*.03,HB,1.4+j*.75,.25+Math.sin(j)*.15,0,1.6,.7,1)}}
const core=new THREE.Group();core.position.y=2.4;H.add(core);s8cSph(core,1.35,HB,0,0,0,1,1.15,1);s8cSph(core,.8,HB,.45,.75,.35);s8cSph(core,.8,HB,.45,.75,-.35);
for(let i=0;i<8;i++){const a=i/8*6.283;const tb=s8cCyl(core,.14,.18,1.6,HB,Math.cos(a)*.8,1.3,Math.sin(a)*.8,8);tb.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5)}
const glow=new THREE.Mesh(new THREE.SphereGeometry(1.7,16,12),new THREE.MeshBasicMaterial({color:'#ff1030',transparent:true,opacity:.12}));core.add(glow);
s8jHeart={H,core,glow,veins};
sc.add(G);return G}
/* ---------- la respuesta a Kiko ---------- */
function s8jClassify(t){const s=' '+String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ ]/g,' ').replace(/\s+/g,' ')+' ';
if(/odio|callate|tonto|tonta|feo|fea|idiota|asco|traidor|maldito/.test(s))return'hate';
if(/perdon|lo siento|perdona|me equivoque|disculpa|fue mi culpa|no debi/.test(s))return'sorry';
if(/vine por ti|te extrane|te quiero|eres mi amigo|regresa|vuelve|ven conmigo|te necesito|me importas|te salvo|vamonos/.test(s))return'care';
if(/^ (nada|no se|ok|ya|aja|mmm|eh) $/.test(s)||s.trim()==='')return'nada';
return'?'}
function s8jShowUI(){try{if(!s8jUI){const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(92vw,460px);background:rgba(10,4,8,.94);border:2px solid #6a0010;border-radius:18px;padding:12px;z-index:2147482000;display:flex;flex-direction:column;gap:8px;font:600 15px system-ui;color:#fff';
 d.innerHTML='<div style="text-align:center">💬 ¿Qué le contestas a Kiko?</div><div style="display:flex;gap:6px"><input id="s8jIn" maxlength="80" placeholder="Escríbele lo que quieras…" style="flex:1;padding:10px;border-radius:12px;border:0;font:15px system-ui"><button id="s8jSend" style="padding:10px 12px;border-radius:12px;border:0;background:#a01030;color:#fff;font-weight:800">Enviar</button></div><div id="s8jBtns" style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap"></div>';
 document.body.appendChild(d);s8jUI=d;const send=()=>{const v=document.getElementById('s8jIn').value;s8jAnswer(s8jClassify(v))};document.getElementById('s8jSend').onclick=send;document.getElementById('s8jIn').onkeydown=e=>{if(e.key==='Enter')send();e.stopPropagation()};
 const B=document.getElementById('s8jBtns');[['🙏 Perdón','#6a4a90','sorry'],['💗 Vine por ti','#c0407a','care'],['😈 Te odio','#4a1020','hate'],['😐 …','#444','nada']].forEach(([t,bg,k])=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='flex:1;min-width:40%;padding:11px;border-radius:12px;border:0;background:'+bg+';color:#fff;font-weight:800;font-size:15px';b.onclick=()=>s8jAnswer(k);B.appendChild(b)})}s8jUI.style.display='flex'}catch(e){}}
function s8jHideUI(){try{if(s8jUI)s8jUI.style.display='none';const i=document.getElementById('s8jIn');if(i){i.value='';i.blur()}}catch(e){}}
function s8jAnswer(k){if(s8jPh!==3||s8jAns)return;if(k==='?'){s8jTries++;if(s8jTries<3){CAP.textContent='🐒💗 Kiko: «¿Qué? …No te entiendo. Dilo claro.»';try{document.getElementById('s8jIn').value=''}catch(e){}return}k='nada'}s8jAns=k;s8jHideUI();s8jPh=4}
/* ---------- golpes y luz ---------- */
function s8jPunch(){if(!s8j||!s8jGo||!me)return 0;let hit=0;const pw=(typeof vrPow!=='undefined'?vrPow:1);
s8jBlobs.forEach(B=>{if(B.dead||Math.hypot(B.x-me.x,B.z-me.z)>2.3)return;hit++;B.hp-=pw>1.7?2:1;B.stun=T+.5;const dx=B.x-me.x,dz=B.z-me.z,l=Math.hypot(dx,dz)||1;B.x+=dx/l;B.z+=dz/l;blood(B.x,.9,B.z,10,'#070707',.08,1.5);try{thud()}catch(e){}if(B.hp<=0){B.dead=true;B.g.visible=false;blackStain(B.x,B.z,.8);blood(B.x,.8,B.z,30,'#070707',.1,2);try{crash()}catch(e){}}});
const K=s8jBoss;if(s8jPh===6&&K&&!K.done&&Math.hypot(K.x-me.x,K.z-me.z)<2.6){if(K.kind==='guard'&&T>K.stun){toast('🔦 ¡Primero quémalo con la luz de Lucho!',1);return hit}
 if(K.kind==='kiko'&&T>K.stun&&Math.random()<.2){tone(1400,600,.2,'square',.05);toast('🛡 ¡Kiko bloqueó con sangre negra!',.8);return hit+1}
 hit++;K.hp-=Math.round(8*pw);K.stun=Math.max(K.stun,T+.35);blood(K.x,1.3,K.z,9,'#070707',.07,1.4);try{thud()}catch(e){}shake=.45;const dx=K.x-me.x,dz=K.z-me.z,l=Math.hypot(dx,dz)||1;s8jMove(K,dx/l*1.2,dz/l*1.2);
 if(K.kind==='kiko'){const said=K.said||(K.said={});const L=K.lines;[[75,0],[45,1],[20,2]].forEach(([h,i])=>{if(K.hp<=h*K.max/100&&!said[h]){said[h]=1;s8cSay(L[i],3.4)}})}
 if(K.hp<=0){K.hp=0;K.done=true;s7cStop();s8jPh=7}}
return hit}
function s8jMove(c,dx,dz){if(s8jOK(c.x+dx,c.z))c.x+=dx;if(s8jOK(c.x,c.z+dz))c.z+=dz}
function s8jActLabel(){if((s8jPh===1||s8jPh===6)&&T>s8jLampT)return'🔦 ¡Luz de Lucho!';if(s8jPh===1||s8jPh===6)return'🔦 Recargando… '+Math.ceil(s8jLampT-T)+'s';return''}
function s8jAct(){if(!(s8jPh===1||s8jPh===6)||T<s8jLampT)return;s8jLampT=T+6;flash=.7;tone(1800,600,.4,'square',.06);noise(.2,.2,8000);let n=0;s8jBlobs.forEach(B=>{if(!B.dead&&Math.hypot(B.x-me.x,B.z-me.z)<9){B.stun=T+3;n++}});const K=s8jBoss;
if(K&&s8jPh===6&&Math.hypot(K.x-me.x,K.z-me.z)<10){if(K.kind==='guard'){K.stun=T+3.2;toast('🔦 ¡El Guardián se quemó! ¡PÉGALE AHORA!',1.6)}else{K.stun=T+1.6;toast('🔦 ¡Kiko se tapó los ojos!',1.2)}n++}
if(!n)toast('🔦 No hay nada cerca',1)}
function s8jHud(){let t='';if(s8jPh===1||s8jPh===6)t+=T>s8jLampT?'  🔦 lista':'  🔦 '+Math.ceil(s8jLampT-T)+'s';const K=s8jBoss;if(s8jPh===6&&K){const n=Math.ceil(K.hp/K.max*10);t+='  '+(K.kind==='kiko'?'🐒💗 Kiko ':'🖤 Guardián ')+'█'.repeat(n)+'░'.repeat(10-n)}return t}
/* ---------- update ---------- */
function s8jUpd(dt){if(!s8j||!me||!s8jG)return;sc.fog.color.set('#070405');sc.background.set('#030202');sc.fog.near=5;sc.fog.far=34;amb.intensity=.16;try{moon.visible=false}catch(e){}pov=true;
const S=s8jL;if(S.LP)S.LP.position.set(me.x+Math.cos(pyaw)*.5,2.2,me.z-Math.sin(pyaw)*.5);
const HH=s8jHeart;if(HH){const b=1+Math.max(0,Math.sin(T*3.2))*.09+Math.max(0,Math.sin(T*3.2-.6))*.05;HH.core.scale.setScalar(b);HH.glow.material.opacity=.08+Math.max(0,Math.sin(T*3.2))*.14;HH.veins.forEach((v,i)=>{v.material.color.setRGB(.1+Math.max(0,Math.sin(T*3.2-i*.2))*.25,0,.02)});if(S.LH)S.LH.intensity=.8+Math.max(0,Math.sin(T*3.2))*1.2}
// equipo
if(T>s8jTrT){s8jTrT=T+.2;const L=s8jTrail[s8jTrail.length-1];if(!L||Math.hypot(L[0]-me.x,L[1]-me.z)>.5)s8jTrail.push([me.x,me.z]);if(s8jTrail.length>90)s8jTrail.shift()}
s8jTeam.forEach((c,i)=>{if(!c.g.visible)return;if(!cineCam&&s8jGo){const want=2+i*1.4,d=Math.hypot(me.x-c.x,me.z-c.z);const p=s8jTrail[Math.max(0,s8jTrail.length-1-(4+i*3))]||[me.x,me.z];const ex=p[0]-c.x,ez=p[1]-c.z,ed=Math.hypot(ex,ez);if(d>want&&ed>.3){const sp=Math.min(ed,(d>7?5.6:4.6)*dt);c.x+=ex/ed*sp;c.z+=ez/ed*sp;c.walking=true;c.yaw=c.tyaw=Math.atan2(-ez,ex)}else c.walking=false;if(d>22){c.x=me.x-Math.cos(pyaw)*want;c.z=me.z+Math.sin(pyaw)*want}}else c.walking=false;try{pose(c,dt)}catch(e){}});
// efectos (bolas negras de Kiko)
for(let i=s8jFx.length-1;i>=0;i--){const f=s8jFx[i];f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;f.m.rotation.y+=dt*5;if(T>f.t||!s8jOK(f.m.position.x,f.m.position.z)){sc.remove(f.m);s8jFx.splice(i,1);continue}if(Math.hypot(f.m.position.x-me.x,f.m.position.z-me.z)<.9&&!cineCam){sc.remove(f.m);s8jFx.splice(i,1);blood(me.x,1.2,me.z,8,'#070707',.07,1.2);if(typeof dodgeT!=='undefined'&&T<dodgeT)toast('💨 ¡La esquivaste!',.8);else if(blk8())toast('🛡 ¡Bloqueaste la bola negra!',.8);else if(inv<=0)ch5Hurt('Una bola de sangre negra te dio de lleno.')}}
// gotas
s8jBlobs.forEach(B=>{if(B.dead)return;let mv=false;if(s8jGo&&!cineCam&&!over&&T>B.stun){const dx=me.x-B.x,dz=me.z-B.z,d=Math.hypot(dx,dz);B.yaw=Math.atan2(-dz,dx);if(d>1){const sp=2.9*dt;if(s8jOK(B.x+dx/d*sp,B.z))B.x+=dx/d*sp;if(s8jOK(B.x,B.z+dz/d*sp))B.z+=dz/d*sp;mv=true}if(d<1.3&&T>B.atkCd){B.atkCd=T+1.6;if(typeof dodgeT!=='undefined'&&T<dodgeT){}else if(blk8())B.stun=T+1.2;else if(inv<=0)ch5Hurt('Las gotas negras te atraparon.')}}s8fBlobPose(B,dt,mv)});
// jefe
const K=s8jBoss;if(K){if(K.kind==='kiko'){const c=K.c;c.x=K.x;c.z=K.z;try{pose(c,dt)}catch(e){}if(K.aura)K.aura.position.set(K.x,1.3,K.z)}else{K.m.x=K.x;K.m.z=K.z;K.m.yaw=K.yaw;s8gMonPose(K.m,dt,K.mv)}
 if(s8jPh===6&&s8jGo&&!cineCam&&!over&&!K.done)s8jBossAI(dt)}}
function s8jBossAI(dt){const K=s8jBoss;const dx=me.x-K.x,dz=me.z-K.z,d=Math.hypot(dx,dz);K.yaw=Math.atan2(-dz,dx);if(K.kind==='kiko'){K.c.yaw=K.c.tyaw=K.yaw;K.c.walking=false}K.mv=false;
if(T<K.stun)return;
// Kiko "perdón": a veces se detiene a pensar
if(K.kind==='kiko'&&s8jAns==='sorry'&&T>K.doubtT&&Math.random()<dt*.25){K.doubtT=T+7;K.stun=T+2.2;s8cSay('🐒💗 Kiko: «…¿Por qué no viniste esa noche? …¡No! ¡Concéntrate!»',2.4);return}
if(K.kind==='kiko'&&!K.called&&K.hp<=K.max*.5){K.called=true;[[-5,-5],[5,-6],[-6,5]].forEach(p=>{const B=mkBlob(.8);sc.add(B.g);B.x=K.x+p[0];B.z=K.z+p[1];B.stun=T+1.2;B.hp=2;B.atkCd=0;s8jBlobs.push(B)});s8cSay('🐒💗 Kiko: «¡Gotas! ¡Vengan!»',2);tone(300,900,.5,'square',.05)}
if(K.st==='wind'){if(T>K.windE){K.st='walk';K.atkCd=T+(K.fast?1:1.5);if(d<2.5){if(typeof dodgeT!=='undefined'&&T<dodgeT)toast('💨 ¡Lo esquivaste!',.8);else if(blk8()){K.stun=T+1.2}else if(inv<=0){ch5Hurt(K.kind==='kiko'?'Kiko te ganó con la sangre negra.':'El Guardián te aplastó.');shake=.8}}}return}
if(d<2&&T>K.atkCd){K.st='wind';K.windE=T+(K.fast?.45:.7);toast('⚠ ¡Va a golpear! 🛡',.8);tone(420,600,.12,'square',.04);return}
if(K.kind==='kiko'&&d>4.5&&T>K.throwT){K.throwT=T+(K.fast?1.8:2.6);const m=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshStandardMaterial({color:'#050507',roughness:.05,metalness:.4}));m.position.set(K.x,1.3,K.z);sc.add(m);s8jFx.push({m,vx:dx/d*9,vz:dz/d*9,t:T+3});tone(260,140,.15,'sine',.04)}
if(d>1.6){const sp=(K.kind==='kiko'?(K.fast?4.2:3.5):2.6)*dt;s8jMove(K,dx/d*sp,dz/d*sp);K.mv=true;if(K.kind==='kiko')K.c.walking=true}}
/* ---------- limpiar ---------- */
function s8jClean(){s8j=false;s8jGo=false;try{s7cStop()}catch(e){}s8jHideUI();s8jHid.forEach(o=>o.visible=true);s8jHid=[];try{pov=s8jPov0}catch(e){}s8jTeam.forEach(c=>{try{sc.remove(c.g)}catch(e){}});s8jTeam=[];s8jBlobs.forEach(B=>{try{sc.remove(B.g)}catch(e){}});s8jBlobs=[];if(s8jBoss){try{sc.remove(s8jBoss.kind==='kiko'?s8jBoss.c.g:s8jBoss.m.g);if(s8jBoss.aura)sc.remove(s8jBoss.aura)}catch(e){}s8jBoss=null}s8jFx.forEach(f=>{try{sc.remove(f.m)}catch(e){}});s8jFx=[];if(s8jG)s8jG.visible=false;['LP','LH'].forEach(k=>{if(s8jL[k])s8jL[k].visible=false})}
function s8jBpm(){return 64}
function s8jMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
/* ---------- el capítulo ---------- */
async function gameS8j(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',TX17+2,0,'mk');me.mode='none';pyaw=0;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=71;try{localStorage.setItem('mm_cap',71)}catch(e){}capBtn();s8j=true;s8jGo=false;s8jPh=0;s8jTrail=[];s8jLampT=0;s8jAns='';s8jTries=0;s8jWave=0;crouch=false;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-2;s8jPov0=pov;pov=true;try{setFov()}catch(e){}
s8jGone=(typeof s8hKikoEnd==='function'?s8hKikoEnd():'friend')==='gone';
CAP.textContent='Bajando a la cueva…';await sleep(.05);
if(!s8jG){s8jG=s8jBuild();const S=s8jL;S.LP=new THREE.PointLight('#fff2d8',.8,11,1.8);sc.add(S.LP);S.LH=new THREE.PointLight('#ff1030',1.2,30,1.4);S.LH.position.set(TX17+S8J_C[0],3.4,0);sc.add(S.LH)}
s8jG.visible=true;['LP','LH'].forEach(k=>s8jL[k].visible=true);
s8jHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight||o.isDirectionalLight)&&o.visible&&o!==s8jL.LP&&o!==s8jL.LH){let p=o,mine=false;while(p){if(p===s8jG){mine=true;break}p=p.parent}if(!mine){o.visible=false;s8jHid.push(o)}}});
try{if(!s7cTr.grn||!s7cTr.rob)s7cLd=false;s7cLoadTr()}catch(e){}
const mkF=(col,x,z,cute)=>{mkCuteF=cute;let c;try{c=mkChar(col,TX17+x,z,'mk')}finally{mkCuteF=null}chars=chars.filter(q=>q!==c);c.x=c.lx=TX17+x;c.z=c.lz=z;c.mode='none';return c};
const ni=mkF('#7a6a8a',0,-1.2,false),lu=mkF('#9a8a6a',0,1.2,false);try{const hm=new THREE.Mesh(new THREE.SphereGeometry(.34,12,8,0,6.3,0,1.5),s8cMat('#e8c33a'));hm.position.set(0,.18,0);lu.hdG.add(hm)}catch(e){}s8jTeam=[ni,lu];
if(!s8jGone){const ki=mkF('#ff7eb6',-1,0,true);try{s8cKikoPin(ki)}catch(e){}s8jTeam.push(ki)}s8jTeam.forEach(c=>{c.yaw=c.tyaw=0});s8jBlobs=[];
me.x=me.lx=TX17+2;me.z=me.lz=0;pyaw=0;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🐒 TEMPORADA 8 · CAPÍTULO 9';await sleep(2.2);CAP.textContent='EL ORIGEN';await sleep(2.4);CAP.className='';CAP.textContent='';
cineCam=dt=>{handsG.visible=false;V1.set(TX17-.5,2,1.8);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX17+10,1.2,0)};skipOn();await fadeTo(0,1.2);
if(!await s8cLines(['Regresaron al laboratorio del Dr. Mandril y encontraron una escotilla escondida en el piso.','Abajo había una cueva… y en el suelo, venas NEGRAS que latían.','🐒 Nico: «Yo ya estuve en la oscuridad una vez. No voy a dejar que le pase a nadie más.»'],3.2)){skipOff();return}skipOff();cineCam=null;
s8jPh=1;s8jGo=true;obj('🕳 Sigue las venas negras hacia el fondo de la cueva');
// gotas en el túnel (2 oleadas)
await until(()=>over||me.x-TX17>14);if(over)return;[[24,-1.5],[25,1.5],[27,0]].forEach(p=>{const B=mkBlob(.9);sc.add(B.g);B.x=TX17+p[0];B.z=p[1];B.stun=T+1.2;B.hp=2;B.atkCd=0;s8jBlobs.push(B)});s8cSay('🐒 Lucho: «¡Gotas! ¡Luz y golpes, como siempre!» 🔦',2.6);try{s7cPlay('grn')}catch(e){}obj('🖤 ¡Revienta las gotas negras!');
await until(()=>over||s8jBlobs.every(b=>b.dead));if(over)return;
await until(()=>over||me.x-TX17>30);if(over)return;[[37,-1.5],[37,1.5],[22,0],[39,0]].forEach(p=>{const B=mkBlob(.9);sc.add(B.g);B.x=TX17+p[0];B.z=p[1];B.stun=T+1.2;B.hp=2;B.atkCd=0;s8jBlobs.push(B)});s8cSay('🐒 Nico: «¡Salen de las paredes! ¡Atrás también!»',2.4);
await until(()=>over||s8jBlobs.every(b=>b.dead));if(over)return;try{s7cStop()}catch(e){}obj('🕳 Ve al fondo de la cueva');
await until(()=>over||me.x-TX17>42);if(over)return;
/* el corazón */
s8jGo=false;s8jPh=2;me.x=TX17+44;me.z=0;pyaw=0;s8jTeam.forEach((c,i)=>{c.x=me.x-1.6-i*.8;c.z=(i-1)*1.3;c.yaw=c.tyaw=0});
cineCam=dt=>{handsG.visible=false;V1.set(TX17+43,3,3.5);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX17+S8J_C[0],2.6,0)};skipOn();
await s8cLines(['Al fondo había una caverna enorme… y en medio, latiendo: el CORAZÓN de la sangre negra.','Cada latido hacía temblar toda la cueva. «PUM… PUM… PUM…»'],3.2);if(over)return;
let K;
if(s8jGone){const kc=mkF('#ff7eb6',S8J_C[0]-4.5,0,true);chars=chars.filter(q=>q!==kc);try{s8cKikoPin(kc)}catch(e){}try{bodyBlood(kc,9,'#050505')}catch(e){}kc.yaw=kc.tyaw=Math.PI;try{pose(kc,.016)}catch(e){}const aura=new THREE.PointLight('#5a00a0',1.4,6,1.6);sc.add(aura);
 K={kind:'kiko',c:kc,x:kc.x,z:kc.z,yaw:Math.PI,hp:100,max:100,st:'walk',stun:0,atkCd:T+1,windE:0,throwT:T+2,doubtT:T+5,aura,done:false,lines:['🐒💗 Kiko: «¡Esto es lo que se siente que te dejen solo!»','🐒💗 Kiko: «¿Sabes cuánto tiempo te esperé en ese bosque? ¡TODA LA NOCHE!»','🐒💗 Kiko: «…¿Por qué me duele más esto que los golpes?»']};
 cineCam=dt=>{handsG.visible=false;V1.set(TX17+46,2,1.5);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(kc.x,1.4,kc.z)};
 await s8cLines(['Junto al corazón había alguien. Rosa… y cubierto de sangre negra.','🐒💗 Kiko: «¿Ahora sí vienes por mí?»','🐒💗 Kiko: «Llegaste tarde.»'],3);skipOff();if(over)return;
 s8jPh=3;CAP.textContent='🐒💗 Kiko te mira, esperando…';s8jShowUI();await until(()=>over||s8jPh===4);s8jHideUI();if(over)return;
 try{localStorage.setItem('mm_kiko9',s8jAns)}catch(e){}skipOn();
 const R={sorry:['🐒💗 Kiko: «…¿Perdón?»','🐒💗 Kiko: «Perdón no arregla nada. …Pero gracias por decirlo.»','Kiko apretó los puños… pero le temblaban.'],care:['🐒💗 Kiko: «…¿Viniste por mí?»','Las manos de Kiko empezaron a temblar. Un poco de sangre negra se le cayó de los brazos.','🐒💗 Kiko: «¡CÁLLATE! ¡No me confundas!»'],hate:['🐒💗 Kiko: «Lo sé.»','🐒💗 Kiko: «Por eso estoy aquí.»','La sangre negra lo cubrió todavía más.'],nada:['🐒💗 Kiko: «…¿Ni siquiera tienes algo que decirme?»','🐒💗 Kiko: «Está bien. Entonces peleamos.»']}[s8jAns]||[];
 await s8cLines(R,3);skipOff();if(over)return;
 if(s8jAns==='care'){K.hp=K.max=75}if(s8jAns==='hate'){K.hp=K.max=140;K.fast=true}if(s8jAns==='sorry'){K.hp=K.max=90}
}else{const m=mkCharco();sc.add(m.g);m.g.scale.setScalar(2.2);K={kind:'guard',m,x:TX17+S8J_C[0]-5,z:0,yaw:Math.PI,hp:90,max:90,st:'walk',stun:0,atkCd:T+1,windE:0,done:false};
 cineCam=dt=>{handsG.visible=false;V1.set(TX17+46,2.4,2);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(K.x,1.8,K.z)};
 await s8cLines(['De uno de los charcos salió algo… el GUARDIÁN del corazón.','🐒 Lucho: «¡Es igual que el Charco, pero más grande! ¡Quémenlo con la luz y luego péguenle!»'],3);skipOff();if(over)return}
s8jBoss=K;cineCam=null;s8jPh=6;s8jGo=true;s8jLampT=0;try{s7cPlay('rob')}catch(e){}obj(K.kind==='kiko'?'⚔ ¡Pelea contra Kiko! 🛡 bloquea sus bolas negras':'⚔ ¡Pelea contra el Guardián! 🔦 primero la luz, luego 👊');
await until(()=>over||s8jPh===7);if(over)return;
/* Kiko huye a la presa (no se lleva a nadie) */
s8jGo=false;s8jFx.forEach(f=>{try{sc.remove(f.m)}catch(e){}});s8jFx=[];s8jBlobs.forEach(b=>{b.dead=true;b.g.visible=false});skipOn();
if(K.kind==='kiko'){const kc=K.c;cineCam=dt=>{handsG.visible=false;V1.set(me.x,2,me.z);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(kc.x,1.1,kc.z)};
 const out={sorry:['🐒💗 Kiko (de rodillas): «…No me pegues más. Ya entendí que sí te importaba… un poquito.»','🐒💗 Kiko: «Pero ya es tarde. La Madre me necesita.»'],care:['🐒💗 Kiko (de rodillas): «¿Por qué viniste? …¿Por qué tenías que venir?»','🐒💗 Kiko: «Si me quedo, la Madre se los come a todos. Si me voy… tal vez no.»'],hate:['🐒💗 Kiko (de rodillas): «Ja… ja… ¿Ves? Ni así me ganas del todo.»','🐒💗 Kiko: «La Madre me va a hacer MÁS fuerte.»'],nada:['🐒💗 Kiko (de rodillas): «…Ganaste. Otra vez.»','🐒💗 Kiko: «Pero esto no se acaba aquí.»']}[s8jAns]||[];
 await s8cLines([...out,'Kiko se tiró a un charco negro… y desapareció.','🐒 Nico: «Los charcos están conectados con la presa. Se fue con la Madre.»'],3.2);if(over)return;kc.g.visible=false;if(K.aura)K.aura.intensity=0}
else{cineCam=dt=>{handsG.visible=false;V1.set(me.x,2.2,me.z);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(K.x,1.4,K.z)};const m0=T;await until(()=>{const a=Math.min(1,(T-m0)/1.6);K.m.g.scale.set(2.2,2.2*(1-a*.95),2.2);return a>=1||over});if(over)return;K.m.g.visible=false;blackStain(K.x,K.z,2.2);
 await s8cLines(['El Guardián se derritió… y su sangre negra corrió hacia los charcos.','🐒 Nico: «Se está regresando a la presa. Con la Madre.»'],3)}
/* el corazón no se rompe */
me.x=TX17+S8J_C[0]-4.2;me.z=0;pyaw=0;cineCam=dt=>{handsG.visible=false;V1.set(TX17+S8J_C[0]-5,2.4,2.4);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(TX17+S8J_C[0],2.4,0)};
await s8cLines(['Le pegaste al corazón con todas tus fuerzas…'],2.4);if(over)return;crash();shake=1.4;flash=.4;tone(70,35,1.2,'sawtooth',.08);
await s8cLines(['…y NO le pasó nada. Solo latió más fuerte.','🐒 Lucho: «Mira las venas… todas van hacia arriba. A la presa.»','🐒 Nico: «Está conectado con la Madre. Mientras ella viva, este corazón no se puede romper.»','🐒 Nico: «Entonces vamos a la presa. Al amanecer. Primero ella… y luego regresamos por esto.»'],3.3);skipOff();if(over)return;
unlock('s8_9');await fadeTo(1,1);cineCam=null;s8jClean();await fadeTo(0,.3);
const fin=s8jGone?({sorry:'Le pediste perdón a Kiko. Peleó, pero dudaba… y huyó con la Madre.',care:'Le dijiste a Kiko que viniste por él. La sangre negra se le empezó a caer… pero huyó con la Madre.',hate:'Le dijiste a Kiko que lo odiabas. Se volvió más fuerte… y huyó con la Madre.',nada:'No le dijiste nada a Kiko. Peleaste, ganaste… y huyó con la Madre.'}[s8jAns]||''):'Derrotaste al Guardián del corazón.';
showMenu('🐒 TEMPORADA 8 · CAPÍTULO 9','EL ORIGEN\nDebajo del laboratorio del Dr. Mandril encontraste la cueva donde late el CORAZÓN de la sangre negra.\n'+fin+'\nPero el corazón no se rompe: está conectado con la Madre.\nAl amanecer, en la presa… se acaba todo.\nContinuará: Temporada 8 · Capítulo 10 (el gran final).','Jugar otra vez',null)}
