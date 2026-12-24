/* ---------- TEMPORADA 8 · capítulo 10: AMANECER (el gran final) ---------- */
// Usa la presa del cap. 8 (s8hBuild, mkMadre) y la cueva del cap. 9 (s8jBuild, s8jHeart). chapPick 72.
var s8k=false,s8kGo=false,s8kPh=0,s8kTeam=[],s8kTrail=[],s8kTrT=0,s8kBlobs=[],s8kMom=null,s8kSlam=null,s8kSlamT=0,s8kLampT=0,s8kHid=[],s8kPov0=true,s8kRef=[],s8kDawnE=0,s8kDawnLen=130,s8kWaveT=0,s8kKiko=null,s8kKikoState='',s8kFx=[],s8kDec='',s8kGone=false,s8kK9='',s8kHeartHP=12,s8kUI=null,s8kDawn=0,s8kWhere='dam',s8kEyeHits=0;
function s8kOK(x,z){if(s8kWhere==='cave')return s8jOK(x,z);return s8hOK(x,z)}
/* ---------- reflectores ---------- */
function s8kMkRef(z){const g=new THREE.Group();g.position.set(TX16+70.6,0,z);sc.add(g);const MET=s8cMat('#3a3e44',{metalness:.7,roughness:.3});s8cCyl(g,.25,.35,.3,MET,0,.15,0,12);s8cCyl(g,.07,.07,1.3,MET,0,.9,0,8);const hd=new THREE.Group();hd.position.y=1.6;g.add(hd);s8cCyl(hd,.45,.38,.6,MET,0,0,0,16).rotation.z=Math.PI/2;const lens=new THREE.Mesh(new THREE.CircleGeometry(.42,18),new THREE.MeshBasicMaterial({color:'#333'}));lens.position.x=.31;lens.rotation.y=Math.PI/2;hd.add(lens);
const beam=new THREE.Mesh(new THREE.CylinderGeometry(.4,3.2,26,16,1,true),new THREE.MeshBasicMaterial({color:'#fff6c0',transparent:true,opacity:.16,side:THREE.DoubleSide,depthWrite:false}));beam.rotation.z=-Math.PI/2;beam.position.x=13.3;beam.visible=false;hd.add(beam);
return{g,hd,lens,beam,x:TX16+70.6,z,on:false,aim:false}}
/* ---------- respuesta: perdonar o acabar ---------- */
function s8kShowUI(){try{if(!s8kUI){const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(92vw,460px);background:rgba(10,4,8,.94);border:2px solid #ffd060;border-radius:18px;padding:12px;z-index:2147482000;display:flex;flex-direction:column;gap:8px;font:600 15px system-ui;color:#fff';
 d.innerHTML='<div style="text-align:center">⚖ ¿Qué haces con Kiko?</div><div style="display:flex;gap:8px"><button id="s8kF" style="flex:1;padding:14px;border-radius:12px;border:0;background:#3a8a5a;color:#fff;font-weight:800;font-size:16px">🤝 Perdonarlo</button><button id="s8kA" style="flex:1;padding:14px;border-radius:12px;border:0;background:#7a1020;color:#fff;font-weight:800;font-size:16px">💀 Acabar con él</button></div>';
 document.body.appendChild(d);s8kUI=d;document.getElementById('s8kF').onclick=()=>s8kDecide('forgive');document.getElementById('s8kA').onclick=()=>s8kDecide('end')}s8kUI.style.display='flex'}catch(e){}}
function s8kDecide(k){if(s8kPh!==25||s8kDec)return;s8kDec=k;try{if(s8kUI)s8kUI.style.display='none'}catch(e){}s8kPh=26}
/* ---------- golpes y luz ---------- */
function s8kPunch(){if(!s8k||!s8kGo||!me)return 0;let hit=0;const pw=(typeof vrPow!=='undefined'?vrPow:1);
s8kBlobs.forEach(B=>{if(B.dead||Math.hypot(B.x-me.x,B.z-me.z)>2.3)return;hit++;B.hp-=pw>1.7?2:1;B.stun=T+.5;const dx=B.x-me.x,dz=B.z-me.z,l=Math.hypot(dx,dz)||1;if(s8kOK(B.x+dx/l,B.z+dz/l)){B.x+=dx/l;B.z+=dz/l}blood(B.x,.9,B.z,10,'#070707',.08,1.5);try{thud()}catch(e){}if(B.hp<=0){B.dead=true;B.g.visible=false;blackStain(B.x,B.z,.8);blood(B.x,.8,B.z,30,'#070707',.1,2);try{crash()}catch(e){}}});
const K=s8kKiko;if(K&&s8kKikoState==='fight'&&Math.hypot(K.x-me.x,K.z-me.z)<2.6){if(T>K.stun&&Math.random()<.2){toast('🛡 ¡Kiko bloqueó!',.8);return hit+1}hit++;K.hp-=Math.round(8*pw);K.stun=T+.4;blood(K.x,1.3,K.z,9,'#070707',.07,1.4);try{thud()}catch(e){}shake=.45;const dx=K.x-me.x,dz=K.z-me.z,l=Math.hypot(dx,dz)||1;if(s8kOK(K.x+dx/l*1.2,K.z+dz/l*1.2)){K.x+=dx/l*1.2;K.z+=dz/l*1.2}if(K.hp<=0){K.hp=0;s8kKikoState='down';s8kPh=25}}
if(s8kPh===6&&Math.hypot(me.x-(TX17+S8J_C[0]),me.z)<5.2){hit++;s8kHeartHP--;shake=.9;try{crash()}catch(e){}blood(TX17+S8J_C[0]-1,2.4,0,30,'#070707',.1,2.2);flash=.25;tone(70,35,.5,'sawtooth',.07);if(s8kHeartHP<=0)s8kPh=7;else toast('💔 ¡El corazón se está rompiendo! ('+s8kHeartHP+')',.9)}
return hit}
function s8kNearRef(){return s8kRef.find(R=>Math.hypot(me.x-R.x,me.z-R.z)<2.4)}
function s8kActLabel(){const R=s8kNearRef();if(s8kPh===1&&R&&!R.on)return'💡 Prender reflector';if(s8kPh===4&&R&&!R.aim)return'🔆 ¡Apuntar a la Madre!';if((s8kPh>=1&&s8kPh<=4)||s8kPh===6){if(T>s8kLampT)return'🔦 ¡Luz de Lucho!';return'🔦 Recargando… '+Math.ceil(s8kLampT-T)+'s'}return''}
function s8kAct(){const R=s8kNearRef();
if(s8kPh===1&&R&&!R.on){R.on=true;R.beam.visible=true;R.lens.material.color.set('#fff6c0');tone(600,1200,.3,'square',.05);const n=s8kRef.filter(q=>q.on).length;obj(n<3?'💡 Prende los 3 reflectores de la presa ('+n+'/3)':'');toast('💡 ¡Reflector encendido! ('+n+'/3)',1.2);if(n>=3)s8kPh=15;return}
if(s8kPh===4&&R&&!R.aim){R.aim=true;R.hd.rotation.z=.25;R.beam.material.opacity=.32;s8kEyeHits++;const M=s8kMom;tone(900,200,1,'sawtooth',.07);shake=1.2;flash=.4;if(M)for(let i=0;i<20;i++)s8cSpark(M.x-6+(Math.random()-.5)*8,M.fy+14+Math.random()*6,M.z+(Math.random()-.5)*8,'#ffb060');s8cSay(['🔆 ¡Le diste en el ojo! ¡AAAAAH! (1/3)','🔆 ¡Otra vez! ¡Se está quemando! (2/3)','🔆 ¡¡EL TERCERO!! (3/3)'][s8kEyeHits-1]||'',2);obj(s8kEyeHits<3?'🔆 Apunta los reflectores al ojo de la Madre ('+s8kEyeHits+'/3)':'');if(s8kEyeHits>=3)s8kPh=45;return}
if(((s8kPh>=1&&s8kPh<=4)||s8kPh===6)&&T>s8kLampT){s8kLampT=T+5;flash=.7;tone(1800,600,.4,'square',.06);noise(.2,.2,8000);let n=0;s8kBlobs.forEach(B=>{if(!B.dead&&Math.hypot(B.x-me.x,B.z-me.z)<9){B.stun=T+3;n++}});const K=s8kKiko;if(K&&s8kKikoState==='fight'&&Math.hypot(K.x-me.x,K.z-me.z)<9){K.stun=T+1.4;n++}toast(n?'🔦 ¡La luz los quemó! ('+n+')':'🔦 No hay nada cerca',1)}}
function s8kHud(){let t='';if(s8kPh>=1&&s8kPh<=3&&s8kDawnE){const s=Math.max(0,Math.ceil(s8kDawnE-T));t+='  🌅 '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}if((s8kPh>=1&&s8kPh<=4)||s8kPh===6)t+=T>s8kLampT?'  🔦':'  🔦'+Math.ceil(s8kLampT-T);const K=s8kKiko;if(K&&s8kKikoState==='fight'){const n=Math.ceil(K.hp/K.max*10);t+='  🐒💗 '+'█'.repeat(n)+'░'.repeat(10-n)}if(s8kPh===6)t+='  💔 '+s8kHeartHP;return t}
/* ---------- update ---------- */
function s8kSpawn(n,sc0){for(let i=0;i<n;i++){const z=Math.max(-60,Math.min(2,me.z+(Math.random()<.5?-1:1)*(5+Math.random()*5)));const B=mkBlob(sc0||.85);sc.add(B.g);B.x=s8kWhere==='cave'?TX17+S8J_C[0]+Math.cos(i*2.1)*10:TX16+69+(Math.random()-.5)*2;B.z=s8kWhere==='cave'?Math.sin(i*2.1)*10:z;B.stun=T+1.2;B.hp=2;B.atkCd=0;s8kBlobs.push(B);for(let k=0;k<8;k++)s8cSpark(B.x,.6,B.z,'#101010')}}
function s8kUpd(dt){if(!s8k||!me)return;const a=s8kDawn;
if(s8kWhere==='dam'){const c=new THREE.Color('#05070d').lerp(new THREE.Color('#f0a878'),a);sc.fog.color.copy(c);sc.background.copy(c);sc.fog.near=8+a*20;sc.fog.far=60+a*140;amb.intensity=.2+a*.75;if(s8hL.LS)s8hL.LS.intensity=a*2.4;if(s8hSun)s8hSun.position.y=-30+a*48}
else{const lit=s8kPh>=8;sc.fog.color.set(lit?'#806050':'#070405');sc.background.set(lit?'#806050':'#030202');sc.fog.near=5;sc.fog.far=lit?60:34;amb.intensity=lit?.7:.18}
try{moon.visible=false}catch(e){}pov=true;if(s8hL.LP)s8hL.LP.position.set(me.x+Math.cos(pyaw)*.5,2.2,me.z-Math.sin(pyaw)*.5);
const HH=s8jHeart;if(HH&&s8kWhere==='cave'&&HH.core.visible){const sp=s8kPh===6?5.5:3.2;const b=1+Math.max(0,Math.sin(T*sp))*.12;HH.core.scale.setScalar(b*(.4+.6*s8kHeartHP/12));HH.glow.material.opacity=.08+Math.max(0,Math.sin(T*sp))*.16}
s8kRef.forEach(R=>{if(R.on)R.beam.material.opacity=(R.aim?.3:.14)+Math.sin(T*9+R.z)*.02});
// equipo
if(T>s8kTrT){s8kTrT=T+.2;const L=s8kTrail[s8kTrail.length-1];if(!L||Math.hypot(L[0]-me.x,L[1]-me.z)>.5)s8kTrail.push([me.x,me.z]);if(s8kTrail.length>90)s8kTrail.shift()}
s8kTeam.forEach((c,i)=>{if(!c.g.visible)return;if(!cineCam&&s8kGo){const want=2+i*1.4,d=Math.hypot(me.x-c.x,me.z-c.z);const p=s8kTrail[Math.max(0,s8kTrail.length-1-(4+i*3))]||[me.x,me.z];const ex=p[0]-c.x,ez=p[1]-c.z,ed=Math.hypot(ex,ez);if(d>want&&ed>.3){const sp=Math.min(ed,(d>7?5.8:4.7)*dt);c.x+=ex/ed*sp;c.z+=ez/ed*sp;c.walking=true;c.yaw=c.tyaw=Math.atan2(-ez,ex)}else c.walking=false;if(d>22){c.x=me.x-Math.cos(pyaw)*want;c.z=me.z+Math.sin(pyaw)*want}
  if(c.helper&&T>(c.hitT||0)){const tg=s8kBlobs.find(B=>!B.dead&&Math.hypot(B.x-c.x,B.z-c.z)<2.2);if(tg){c.hitT=T+1.1;tg.hp--;tg.stun=T+.5;blood(tg.x,.9,tg.z,6,'#070707',.07,1.2);if(tg.hp<=0){tg.dead=true;tg.g.visible=false;blackStain(tg.x,tg.z,.7)}}}}else c.walking=false;try{pose(c,dt)}catch(e){}});
// bolas negras de Kiko
for(let i=s8kFx.length-1;i>=0;i--){const f=s8kFx[i];f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;if(T>f.t||!s8kOK(f.m.position.x,f.m.position.z)){sc.remove(f.m);s8kFx.splice(i,1);continue}if(Math.hypot(f.m.position.x-me.x,f.m.position.z-me.z)<.9&&!cineCam){sc.remove(f.m);s8kFx.splice(i,1);if(typeof dodgeT!=='undefined'&&T<dodgeT){}else if(blk8())toast('🛡 ¡Bloqueaste!',.7);else if(inv<=0)ch5Hurt('Una bola de sangre negra de Kiko te dio.')}}
// gotas
s8kBlobs.forEach(B=>{if(B.dead)return;let mv=false;if(s8kGo&&!cineCam&&!over&&T>B.stun){const dx=me.x-B.x,dz=me.z-B.z,d=Math.hypot(dx,dz);B.yaw=Math.atan2(-dz,dx);if(d>1){const sp=3*dt;if(s8kOK(B.x+dx/d*sp,B.z))B.x+=dx/d*sp;if(s8kOK(B.x,B.z+dz/d*sp))B.z+=dz/d*sp;mv=true}if(d<1.3&&T>B.atkCd){B.atkCd=T+1.6;if(typeof dodgeT!=='undefined'&&T<dodgeT){}else if(blk8())B.stun=T+1.2;else if(inv<=0)ch5Hurt('Las gotas negras te atraparon.')}}s8fBlobPose(B,dt,mv)});
// Kiko
const K=s8kKiko;if(K&&K.c.g.visible){const c=K.c;c.x=K.x;c.z=K.z;if(s8kKikoState==='fight'&&s8kGo&&!cineCam&&!over)s8kKikoAI(dt);else c.walking=false;try{pose(c,dt)}catch(e){}if(K.aura)K.aura.position.set(K.x,1.3,K.z)}
// la Madre
const M=s8kMom;if(M&&M.g.visible){if(!M.sink)M.z+=(Math.max(-60,Math.min(2,me.z))-M.z)*Math.min(1,dt*.5);M.g.position.set(M.x,M.fy,M.z);M.yaw=Math.PI;s8hMomPose(M,dt);M.g.position.y=M.fy}
if(s8kWhere==='dam'&&s8kGo&&!cineCam&&!over&&(s8kPh>=1&&s8kPh<=4))s8kSlamUpd(dt);
if(!s8kGo||cineCam||over)return;
// oleadas de gotas
if((s8kPh===1||s8kPh===2||s8kPh===3||s8kPh===4||s8kPh===6)&&T>s8kWaveT){s8kWaveT=T+(s8kPh===6?9:16);const alive=s8kBlobs.filter(b=>!b.dead).length;if(alive<6)s8kSpawn(s8kPh>=3?3:2)}
// el amanecer
if(s8kPh>=2&&s8kPh<=3&&s8kDawnE){s8kDawn=Math.max(0,Math.min(1,1-(s8kDawnE-T)/s8kDawnLen))*.3;if(s8kGone&&s8kPh===2&&T>s8kDawnE-s8kDawnLen*.5&&s8kKikoState==='')s8kPh=21;if(T>s8kDawnE)s8kPh=35}}
function s8kSlamUpd(dt){if(!s8kSlam&&T>s8kSlamT){const lead=-Math.sin(pyaw)*2.2;const tx=TX16+69+(Math.random()-.5)*2.4,tz=Math.max(-60,Math.min(2,me.z+lead+(Math.random()-.5)*2));const ring=new THREE.Mesh(new THREE.RingGeometry(1.2,1.6,24),new THREE.MeshBasicMaterial({color:'#ff2020',transparent:true,opacity:.8,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(tx,.05,tz);sc.add(ring);
 const ten=new THREE.Group();for(let j=0;j<10;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(.5-j*.03,10,8),new THREE.MeshStandardMaterial({color:'#050507',roughness:.05,metalness:.4}));s.position.y=j*1.1;ten.add(s)}ten.position.set(tx+6,14,tz);ten.rotation.z=.6;sc.add(ten);s8kSlam={x:tx,z:tz,ring,ten,t0:T};tone(220,120,.3,'square',.04)}
if(s8kSlam){const S2=s8kSlam,t=T-S2.t0;S2.ring.material.opacity=.4+Math.sin(T*20)*.4;if(t<1.1){S2.ten.position.set(S2.x+6-t*3,14-t*6,S2.z);S2.ten.rotation.z=.6+t*.5}else if(t<1.3){S2.ten.position.set(S2.x+1.5,1,S2.z);S2.ten.rotation.z=1.5;if(!S2.hit){S2.hit=1;try{crash()}catch(e){}shake=1;for(let i=0;i<14;i++)s8cSpark(S2.x,.4,S2.z,i%2?'#8e8a80':'#050505');blackStain(S2.x,S2.z,.9);if(Math.hypot(me.x-S2.x,me.z-S2.z)<1.7&&inv<=0){if(typeof dodgeT!=='undefined'&&T<dodgeT)toast('💨 ¡Por poquito!',.8);else ch5Hurt('Un tentáculo de la Madre te aplastó.')}}}
 else{S2.ten.position.y+=dt*20;if(t>2){sc.remove(S2.ring);sc.remove(S2.ten);s8kSlam=null;s8kSlamT=T+(s8kPh===4?.9:1.4)}}}}
function s8kKikoAI(dt){const K=s8kKiko,c=K.c;const dx=me.x-K.x,dz=me.z-K.z,d=Math.hypot(dx,dz);c.yaw=c.tyaw=Math.atan2(-dz,dx);c.walking=false;if(T<K.stun)return;
if(K.st==='wind'){if(T>K.windE){K.st='walk';K.atkCd=T+1.2;if(d<2.5){if(typeof dodgeT!=='undefined'&&T<dodgeT)toast('💨 ¡Lo esquivaste!',.8);else if(blk8())K.stun=T+1.2;else if(inv<=0)ch5Hurt('Kiko te ganó en la presa.')}}return}
if(d<2&&T>K.atkCd){K.st='wind';K.windE=T+.55;toast('⚠ ¡Kiko va a golpear! 🛡',.7);return}
if(d>4&&T>K.throwT){K.throwT=T+1.9;for(let k=-1;k<=1;k+=2){const m=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshStandardMaterial({color:'#050507',roughness:.05,metalness:.4}));m.position.set(K.x,1.3,K.z);sc.add(m);const a=Math.atan2(dz,dx)+k*.12;s8kFx.push({m,vx:Math.cos(a)*9,vz:Math.sin(a)*9,t:T+3})}}
if(d>1.6){const sp=4*dt;if(s8kOK(K.x+dx/d*sp,K.z))K.x+=dx/d*sp;if(s8kOK(K.x,K.z+dz/d*sp))K.z+=dz/d*sp;c.walking=true}}
/* ---------- limpiar ---------- */
function s8kClean(){s8k=false;s8kGo=false;try{s7cStop()}catch(e){}try{if(s8kUI)s8kUI.style.display='none'}catch(e){}s8kHid.forEach(o=>o.visible=true);s8kHid=[];try{pov=s8kPov0}catch(e){}s8kTeam.forEach(c=>{try{sc.remove(c.g)}catch(e){}});s8kTeam=[];s8kBlobs.forEach(B=>{try{sc.remove(B.g)}catch(e){}});s8kBlobs=[];if(s8kMom){try{sc.remove(s8kMom.g)}catch(e){}s8kMom=null}if(s8kSlam){try{sc.remove(s8kSlam.ring);sc.remove(s8kSlam.ten)}catch(e){}s8kSlam=null}if(s8kKiko){try{sc.remove(s8kKiko.c.g);if(s8kKiko.aura)sc.remove(s8kKiko.aura)}catch(e){}s8kKiko=null}s8kFx.forEach(f=>{try{sc.remove(f.m)}catch(e){}});s8kFx=[];s8kRef.forEach(R=>{try{sc.remove(R.g)}catch(e){}});s8kRef=[];if(s8hG)s8hG.visible=false;if(s8jG)s8jG.visible=false;if(s8jHeart)s8jHeart.core.visible=true;['LP','LS','LM'].forEach(k=>{if(s8hL[k])s8hL[k].visible=false});if(s8jL.LH)s8jL.LH.visible=false;s8kDawn=0}
function s8kBpm(){return 64}
function s8kMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
/* ---------- el capítulo ---------- */
async function gameS8k(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',TX16+60,0,'mk');me.mode='none';pyaw=0;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=72;try{localStorage.setItem('mm_cap',72)}catch(e){}capBtn();s8k=true;s8kGo=false;s8kPh=0;s8kTrail=[];s8kLampT=0;s8kSlamT=0;s8kDawn=0;s8kDawnE=0;s8kDec='';s8kKikoState='';s8kHeartHP=12;s8kEyeHits=0;s8kWhere='dam';crouch=false;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-4;s8kPov0=pov;pov=true;try{setFov()}catch(e){}
s8kGone=(typeof s8hKikoEnd==='function'?s8hKikoEnd():'friend')==='gone';try{s8kK9=localStorage.getItem('mm_kiko9')||''}catch(e){s8kK9=''}
CAP.textContent='Esperando el amanecer…';await sleep(.05);
if(!s8hG){const B=s8hBuild();s8hG=B.G;const S=s8hL;S.LP=new THREE.PointLight('#fff2d8',.7,10,1.8);sc.add(S.LP);S.LS=new THREE.DirectionalLight('#ffd0a0',0);S.LS.position.set(TX16+200,40,-40);sc.add(S.LS);S.LM=new THREE.PointLight('#8aa0d0',.6,140,1);S.LM.position.set(TX16+40,40,-20);sc.add(S.LM)}
if(!s8jG){s8jG=s8jBuild();const S=s8jL;S.LP=new THREE.PointLight('#fff2d8',.8,11,1.8);sc.add(S.LP);S.LH=new THREE.PointLight('#ff1030',1.2,30,1.4);S.LH.position.set(TX17+S8J_C[0],3.4,0);sc.add(S.LH)}
s8hG.visible=true;s8jG.visible=true;s8jHeart.core.visible=true;['LP','LS','LM'].forEach(k=>s8hL[k].visible=true);s8hL.LS.intensity=0;s8jL.LH.visible=true;if(s8jL.LP)s8jL.LP.visible=false;
s8kHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight||o.isDirectionalLight)&&o.visible&&o!==s8hL.LP&&o!==s8hL.LS&&o!==s8hL.LM&&o!==s8jL.LH){let p=o,mine=false;while(p){if(p===s8hG||p===s8jG){mine=true;break}p=p.parent}if(!mine){o.visible=false;s8kHid.push(o)}}});
try{if(!s7cTr.lms||!s7cTr.rob)s7cLd=false;s7cLoadTr()}catch(e){}
const mkF=(col,x,z,cute)=>{mkCuteF=cute;let c;try{c=mkChar(col,TX16+x,z,'mk')}finally{mkCuteF=null}chars=chars.filter(q=>q!==c);c.x=c.lx=TX16+x;c.z=c.lz=z;c.mode='none';return c};
const ni=mkF('#7a6a8a',58,-1.2,false),lu=mkF('#9a8a6a',58,1.2,false);try{const hm=new THREE.Mesh(new THREE.SphereGeometry(.34,12,8,0,6.3,0,1.5),s8cMat('#e8c33a'));hm.position.set(0,.18,0);lu.hdG.add(hm)}catch(e){}ni.helper=true;lu.helper=true;s8kTeam=[ni,lu];
if(!s8kGone){const ki=mkF('#ff7eb6',57,0,true);try{s8cKikoPin(ki)}catch(e){}ki.helper=true;s8kTeam.push(ki)}s8kTeam.forEach(c=>{c.yaw=c.tyaw=0});
s8kRef=[s8kMkRef(-10),s8kMkRef(-30),s8kMkRef(-50)];s8kBlobs=[];
const M=mkMadre();s8kMom=M;sc.add(M.g);M.x=TX16+96;M.z=-20;M.fy=-30;M.g.scale.setScalar(13);M.sink=false;M.g.visible=false;
me.x=me.lx=TX16+60;me.z=me.lz=0;pyaw=0;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🐒 TEMPORADA 8 · CAPÍTULO 10';await sleep(2.4);CAP.textContent='AMANECER';await sleep(2.4);CAP.textContent='(el gran final)';await sleep(1.6);CAP.className='';CAP.textContent='';
cineCam=dt=>{handsG.visible=false;V1.set(TX16+58,2.6,4);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX16+69,1,-20)};skipOn();await fadeTo(0,1.2);
const K9={sorry:'🐒 Nico: «Kiko dudó cuando le pediste perdón. Tal vez todavía hay un Kiko bueno ahí adentro.»',care:'🐒 Nico: «Cuando le dijiste que viniste por él, se le cayó la sangre negra. Todavía se puede salvar.»',hate:'🐒 Nico: «Kiko está lleno de coraje. Va a pelear con todo.»',nada:'🐒 Nico: «Kiko va a estar ahí. Prepárate.»'};
if(!await s8cLines(['Faltaban unos minutos para que saliera el sol. Regresaron a la presa.','🐒 Lucho: «Este es el plan: prendemos los 3 reflectores y aguantamos hasta el amanecer.»','🐒 Nico: «Cuando salga el sol, apuntamos los reflectores a su ojo. Y luego… al corazón.»',s8kGone?(K9[s8kK9]||K9.nada):'🐒💗 Kiko: «Esta vez nadie se queda atrás. Ni yo.»','🐒 Lucho: «Es la última vez. Hoy se acaba la sangre negra.»'],3.3)){skipOff();return}skipOff();
/* fase 1: los reflectores */
cineCam=null;s8kPh=1;s8kGo=true;s8kWaveT=T+6;s8kSlamT=T+9999;obj('💡 Prende los 3 reflectores de la presa (0/3)');s8cSay('💡 Están a lo largo de la presa. ¡Rápido, antes de que despierte!',3);try{s7cPlay('rob')}catch(e){}
await until(()=>over||s8kPh===15);if(over)return;
/* despierta la Madre */
s8kGo=false;try{s7cStop()}catch(e){}M.g.visible=true;cineCam=dt=>{handsG.visible=false;V1.set(me.x-1,3,me.z+3);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(M.x,M.fy+10,M.z)};skipOn();
tone(40,25,3,'sawtooth',.09);const r0=T;await until(()=>{const a=Math.min(1,(T-r0)/4);M.fy=-30+a*24;shake=.6*a;return a>=1||over});if(over)return;try{growl()}catch(e){}
CAP.className='furia';CAP.textContent='🖤 ¡LA MADRE DESPERTÓ!';shake=1.6;await sleep(2.2);CAP.className='';if(over)return;
await s8cLines(['🐒 Lucho: «¡Aguanten hasta que salga el sol! ¡Que no los aplaste!»'],2.6);skipOff();if(over)return;
/* fase 2: aguantar hasta el amanecer */
cineCam=null;s8kPh=2;s8kGo=true;s8kDawnE=T+s8kDawnLen;s8kSlamT=T+1.5;s8kWaveT=T+3;try{s7cPlay('lms')}catch(e){}obj('🌅 ¡Aguanta hasta el amanecer! Esquiva los círculos rojos');
await until(()=>over||s8kPh===21||s8kPh===35);if(over)return;
if(s8kPh===21){/* Kiko aparece */s8kGo=false;const kc=mkF('#ff7eb6',69,me.z-TX16*0-14>-60?0:0,true);kc.x=TX16+69;kc.z=Math.max(-58,me.z-9);try{s8cKikoPin(kc)}catch(e){}try{bodyBlood(kc,9,'#050505')}catch(e){}const aura=new THREE.PointLight('#5a00a0',1.4,6,1.6);sc.add(aura);
 s8kKiko={c:kc,x:kc.x,z:kc.z,hp:s8kK9==='hate'?120:s8kK9==='care'?70:90,max:0,st:'walk',stun:T+1,atkCd:T+1.5,windE:0,throwT:T+2,aura};s8kKiko.max=s8kKiko.hp;
 cineCam=dt=>{handsG.visible=false;V1.set(me.x+.5,2,me.z+1.5);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(kc.x,1.3,kc.z)};skipOn();
 const KL={sorry:['De la cabeza de la Madre saltó alguien… Kiko.','🐒💗 Kiko: «Me pediste perdón… y no puedo dejar de pensarlo. ¡Pero la Madre me necesita!»'],care:['De la cabeza de la Madre saltó alguien… Kiko.','🐒💗 Kiko: «Viniste por mí… ¿por qué? ¡Ya no sé qué hacer!»'],hate:['De la cabeza de la Madre saltó alguien… Kiko.','🐒💗 Kiko: «Me odias, ¿no? Pues hoy te lo voy a demostrar.»'],nada:['De la cabeza de la Madre saltó alguien… Kiko.','🐒💗 Kiko: «¿Pensaste que me iba a quedar escondido?»']};
 await s8cLines(KL[s8kK9]||KL.nada,3);skipOff();if(over)return;cineCam=null;s8kKikoState='fight';s8kPh=2;s8kGo=true;obj('⚔ ¡Pelea contra Kiko! (y sigue esquivando los tentáculos)');
 await until(()=>over||s8kPh===25);if(over)return;
 /* perdonarlo o acabar con él */
 s8kGo=false;s8kFx.forEach(f=>{try{sc.remove(f.m)}catch(e){}});s8kFx=[];if(s8kSlam){try{sc.remove(s8kSlam.ring);sc.remove(s8kSlam.ten)}catch(e){}s8kSlam=null}cineCam=dt=>{handsG.visible=false;V1.set(me.x,1.9,me.z);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(kc.x,.9,kc.z)};const dl=s8kDawnE-T;
 await s8cLines(['Kiko cayó de rodillas, temblando.','🐒💗 Kiko: «…Hazlo. Ya. Acaba conmigo.»'],3);if(over)return;
 CAP.textContent='⚖ ¿Qué haces con Kiko?';s8kShowUI();await until(()=>over||s8kPh===26);if(over)return;skipOn();
 if(s8kDec==='forgive'){await s8cLines(['Le tendiste la mano.','🐒💗 Kiko: «…¿Me perdonas? ¿Después de todo?»','La sangre negra se le empezó a caer del cuerpo como si fuera lodo… y debajo estaba el Kiko rosa de siempre.','🐒💗 Kiko: «Gracias. Ahora sí… vamos a acabar con ella. JUNTOS.»'],3.3);if(over)return;s8kKikoState='ally';kc.helper=true;s8kTeam.push(kc);if(aura)aura.intensity=0;for(let i=0;i<30;i++)s8cSpark(kc.x,1.2,kc.z,i%2?'#ff7eb6':'#ffd0e4');try{unlock('s8_10a')}catch(e){}}
 else{await s8cLines(['🐒💗 Kiko: «…Sabía que lo ibas a hacer.»'],2.6);if(over)return;crash();shake=1.6;flash=.6;blood(kc.x,1,kc.z,50,'#070707',.12,2.4);CAP.className='furia';CAP.textContent='¡¡PUM!!';await sleep(1.2);CAP.className='';
  kc.g.visible=false;if(aura)aura.intensity=0;blackStain(kc.x,kc.z,1.4);await s8cLines(['Kiko cayó de la presa… al embalse negro. Y no volvió a salir.','🐒 Lucho: «…» · 🐒 Nico: «Sigan. No hay tiempo.»'],3.2);if(over)return;s8kKikoState='gone';try{unlock('s8_10b')}catch(e){}}
 skipOff();s8kDawnE=T+Math.max(25,dl);cineCam=null;s8kPh=3;s8kGo=true;s8kSlamT=T+1.5;obj('🌅 ¡Ya casi amanece! ¡Aguanta!');
 await until(()=>over||s8kPh===35);if(over)return}
/* fase 3: sale el sol y apuntan los reflectores */
s8kGo=false;if(s8kSlam){try{sc.remove(s8kSlam.ring);sc.remove(s8kSlam.ten)}catch(e){}s8kSlam=null}cineCam=dt=>{handsG.visible=false;V1.set(me.x-1,3.4,me.z+2);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX16+140,6,-40)};skipOn();
const d0=T;await until(()=>{s8kDawn=.3+Math.min(.7,(T-d0)/3*.7);return T-d0>3||over});if(over)return;CAP.className='furia';CAP.textContent='🌅 ¡¡SALIÓ EL SOL!!';await sleep(2);CAP.className='';if(over)return;
tone(900,80,2,'sawtooth',.08);shake=1.4;M.fy=-2;cineCam=dt=>{handsG.visible=false;V1.set(me.x-1,2.8,me.z+3);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(M.x,M.fy+14,M.z)};
await s8cLines(['La Madre gritó… pero esta vez NO se hundió. Se levantó todavía más, furiosa, y abrió su ojo rojo.','🐒 Lucho: «¡Ahora! ¡Apunten los reflectores a su OJO! ¡Los tres!»'],3.2);skipOff();if(over)return;
cineCam=null;s8kPh=4;s8kGo=true;s8kSlamT=T+1;obj('🔆 Apunta los reflectores al ojo de la Madre (0/3)');try{s7cPlay('lms')}catch(e){}
await until(()=>over||s8kPh===45);if(over)return;
/* la Madre explota */
s8kGo=false;if(s8kSlam){try{sc.remove(s8kSlam.ring);sc.remove(s8kSlam.ten)}catch(e){}s8kSlam=null}s8kBlobs.forEach(b=>{b.dead=true;b.g.visible=false});cineCam=dt=>{handsG.visible=false;V1.set(me.x-1,3,me.z+3);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(M.x,M.fy+12,M.z)};skipOn();
tone(1200,40,3,'sawtooth',.09);noise(2,.6,1200);const e0=T;await until(()=>{const a=Math.min(1,(T-e0)/2.6);M.g.scale.setScalar(13+a*4);shake=1.5;if(Math.random()<.6)s8cSpark(M.x+(Math.random()-.5)*24,M.fy+8+Math.random()*16,M.z+(Math.random()-.5)*24,Math.random()<.5?'#ffb060':'#050505');return a>=1||over});if(over)return;
M.g.visible=false;flash=1;crash();shake=2;CAP.className='furia';CAP.textContent='💥💥💥';for(let i=0;i<80;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.15+Math.random()*.2,6,5),new THREE.MeshBasicMaterial({color:'#050505'}));m.position.set(me.x+(Math.random()-.5)*30,18+Math.random()*10,me.z+(Math.random()-.5)*30);sc.add(m);s8cFx.push({m,vx:0,vy:-6-Math.random()*6,vz:0,t:T+4,g:1})}
await sleep(2);CAP.className='';if(over)return;
await s8cLines(['La Madre EXPLOTÓ en una lluvia negra.','🐒 Nico: «¡Todavía no! ¡El corazón! ¡Si no lo rompemos, va a volver!»','Corrieron de regreso al laboratorio… y bajaron a la cueva.'],3.2);skipOff();if(over)return;
/* fase 4: el corazón */
await fadeTo(1,.8);if(over)return;s8kWhere='cave';s8kDawn=0;s8hL.LS.intensity=0;s8kBlobs.forEach(b=>{try{sc.remove(b.g)}catch(e){}});s8kBlobs=[];me.x=TX17+44;me.z=0;pyaw=0;s8kTrail=[];s8kTeam.forEach((c,i)=>{c.x=me.x-1.6-i*.8;c.z=(i-1)*1.3;c.yaw=c.tyaw=0});if(s8hL.LP)s8hL.LP.distance=12;
cineCam=dt=>{handsG.visible=false;V1.set(TX17+44,2.6,3);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(TX17+S8J_C[0],2.4,0)};await fadeTo(0,.8);skipOn();
await s8cLines(['El corazón latía como loco… «PUM PUM PUM PUM». Sin la Madre, ya no tenía protección.','🐒 Lucho: «¡Ahora sí se puede romper! ¡PÉGALE CON TODO!»'],3);skipOff();if(over)return;
cineCam=null;s8kPh=6;s8kGo=true;s8kWaveT=T+3;try{s7cPlay('lms')}catch(e){}obj('💔 ¡Rompe el corazón de la sangre negra! (12 golpes)');
await until(()=>over||s8kPh===7);if(over)return;
/* se acaba la sangre negra PARA SIEMPRE */
s8kGo=false;try{s7cStop()}catch(e){}s8kBlobs.forEach(b=>{b.dead=true;b.g.visible=false});const HH=s8jHeart;cineCam=dt=>{handsG.visible=false;V1.set(TX17+S8J_C[0]-6,2.6,2.5);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(TX17+S8J_C[0],2.4,0)};skipOn();
tone(60,20,3,'sawtooth',.1);noise(1.6,.6,600);const h0=T;await until(()=>{const a=Math.min(1,(T-h0)/2.4);HH.core.scale.setScalar(Math.max(.01,1-a));shake=1.6*(1-a)+.2;if(Math.random()<.5)s8cSpark(TX17+S8J_C[0]+(Math.random()-.5)*3,2.4+(Math.random()-.5)*2,(Math.random()-.5)*3,'#050505');return a>=1||over});if(over)return;
HH.core.visible=false;flash=1;CAP.className='furia';CAP.textContent='💔 …';await sleep(1.4);CAP.className='';if(over)return;
await s8cLines(['El corazón se rompió en mil pedazos… y se hizo polvo.','En ese momento, toda la sangre negra del mundo se SECÓ: los charcos, las gotas, las venas… todo.',s8kKikoState==='ally'?'A Kiko se le cayó la última gota negra que tenía. Por fin estaba limpio.':'Ya no quedaba ni una sola gota moviéndose. Ni una.'],3.3);if(over)return;
/* epílogo: el amanecer */
await fadeTo(1,1);if(over)return;s8kWhere='dam';s8kDawn=1;s8hL.LS.intensity=2.4;me.x=TX16+60;me.z=0;pyaw=0;s8kTeam.forEach((c,i)=>{c.x=me.x+1.2+i*1.1;c.z=-1.6+i*1.1;c.yaw=c.tyaw=0;c.walking=false});
cineCam=dt=>{handsG.visible=false;V1.set(TX16+56,2.2,3.5);cam.position.lerp(V1,Math.min(1,dt));cam.lookAt(TX16+140,8,-40)};await fadeTo(0,1.2);
const epi=[...(s8kKikoState==='ally'?['🐒💗 Kiko: «¿Ahora qué hacemos?»','🐒 Lucho: «Primero dormir. Llevamos días sin dormir.» · 🐒 Nico: «Y desayunar.»','🐒💗 Kiko (muy bajito): «…Gracias por no rendirte conmigo.» 💗']:s8kKikoState==='gone'?['Nadie dijo nada por un buen rato.','🐒 Nico: «…Hiciste lo que tenías que hacer.»','🐒 Lucho: «Vámonos a casa.»']:['🐒💗 Kiko: «¡LO LOGRAMOS!»','🐒 Lucho: «…Sí. Lo logramos. Hasta tú, Kiko.» · 🐒💗 Kiko: «¿Eso fue un cumplido?»','🐒 Nico: «Ni te emociones.»']),'Los monos se sentaron arriba de la presa a ver el amanecer.','Por primera vez en mucho tiempo… no había nada persiguiéndolos.'];
await s8cLines(epi,3.4);skipOff();if(over)return;
CAP.className='furia';CAP.textContent='🐒 FIN DE LA TEMPORADA 8';await sleep(3);CAP.className='';
unlock('s8_10');await fadeTo(1,1.2);cineCam=null;s8kClean();await fadeTo(0,.3);
const kfin=s8kKikoState==='ally'?'Perdonaste a Kiko: se le cayó la sangre negra y peleó a tu lado.':s8kKikoState==='gone'?'Acabaste con Kiko: cayó al embalse negro y no volvió a salir.':'Kiko peleó a tu lado hasta el final.';
showMenu('🐒 TEMPORADA 8 · CAPÍTULO 10','AMANECER — EL GRAN FINAL\nPrendiste los 3 reflectores de la presa y aguantaste toda la noche contra la Madre.\n'+kfin+'\nAl salir el sol, apuntaste los reflectores a su ojo y la Madre EXPLOTÓ.\nBajaste a la cueva y rompiste el CORAZÓN: toda la sangre negra del mundo se secó. Para siempre.\nLos monos vieron el amanecer juntos… sin nada que los persiguiera.\n🐒 FIN DE LA TEMPORADA 8 · EL ÚLTIMO MONO','Jugar otra vez',null)}

/* chispas de s8cSpark en los capítulos que no son el de Kiko (antes se quedaban congeladas) */
function s8cFxUpd(dt){if(typeof s8c!=='undefined'&&s8c)return;if(typeof s8cFx==='undefined'||!s8cFx.length)return;for(let i=s8cFx.length-1;i>=0;i--){const f=s8cFx[i];if(T>f.t){try{sc.remove(f.m)}catch(e){}s8cFx.splice(i,1);continue}if(f.g){f.vy-=9.8*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;if(f.m.position.y<=.05){f.vx*=.8;f.vz*=.8}}}}
