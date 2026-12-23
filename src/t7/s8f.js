/* ---------- TEMPORADA 8 · capítulo 7: LA FOGATA (Kiko se confiesa) ---------- */
var TX15=42000,s8f=false,s8fGo=false,s8fG=null,s8fHid=[],s8fPh=0,s8fKiko=null,s8fNico=null,s8fLucho=null,s8fSticks=[],s8fGot=0,s8fFire=null,s8fBlobs=[],s8fAns='',s8fUI=null,s8fPov0=true,s8fL={},s8fFlies=[],s8fRust=0,s8fTries=0,s8fKikoHit=0,s8fSaveK=false,s8fGrabE=0;
function KK0(){return!!s8fKiko}
function s8fHud(){const K=s8fKiko;if(s8fPh===7&&s8fSaveK&&K&&!K.safe)return'  ⏳ Kiko '+Math.max(0,Math.ceil(s8fGrabE-T))+'s'+(K.grabbedBy?' 🖤':'');return''}
const S8F_R=15;
function s8fOK(x,z){const lx=x-TX15;if(typeof modFly!=='undefined'&&modFly)return Math.hypot(lx,z)<40;const d=Math.hypot(lx,z);if(d>S8F_R-.4)return false;if(d<1.3)return false;if(Math.hypot(lx+5.5,z-4.5)<1.9)return false;return true}
/* ---------- 🖤 GOTA NEGRA (lo que salió del charco) ---------- */
function mkBlob(sc0){const g=new THREE.Group();const BK=new THREE.MeshStandardMaterial({color:'#060608',roughness:.08,metalness:.35}),WH=new THREE.MeshBasicMaterial({color:'#f4f4f4'}),RD=new THREE.MeshBasicMaterial({color:'#ff2030'});
const body=new THREE.Group();body.position.y=.75;g.add(body);const core=s8cSph(body,.62,BK,0,0,0,1,.85,1);
const bumps=[];for(let i=0;i<9;i++){const a=i/9*6.283,y=(Math.random()-.4)*.5;const b=s8cSph(body,.18+Math.random()*.14,BK,Math.cos(a)*.5,y,Math.sin(a)*.5);bumps.push({b,a,y,ph:Math.random()*6})}
const drips=[];for(let i=0;i<7;i++){const a=Math.random()*6.283;const d=new THREE.Mesh(new THREE.CylinderGeometry(.05,.02,.4+Math.random()*.3,6),BK);d.position.set(Math.cos(a)*.45,-.55,Math.sin(a)*.45);body.add(d);drips.push(d)}
// cara: ojos blancos huecos y boca con dientes
[-1,1].forEach(k=>{s8cSph(body,.11,WH,.55,.15,k*.17,.4,1.2,1);s8cSph(body,.04,RD,.6,.14,k*.17)});
const mouth=new THREE.Group();mouth.position.set(.56,-.14,0);body.add(mouth);s8cSph(mouth,.16,new THREE.MeshBasicMaterial({color:'#200006'}),0,0,0,.3,.55,1.5);for(let j=0;j<7;j++){const t=new THREE.Mesh(new THREE.ConeGeometry(.02,.07,4),WH);t.position.set(.04,.06,-.18+j*.06);t.rotation.z=Math.PI;mouth.add(t)}
// brazos de líquido
const arms=[];[-1,1].forEach(k=>{const A=new THREE.Group();A.position.set(.1,.05,k*.55);body.add(A);let p=A;const segs=[];for(let j=0;j<4;j++){const s=new THREE.Group();s.position.z=j?k*.18:0;p.add(s);s8cSph(s,.1-j*.015,BK,0,0,k*.09);segs.push(s);p=s}const cl=new THREE.Group();cl.position.z=k*.2;p.add(cl);for(let j=0;j<3;j++){const f=new THREE.Mesh(new THREE.ConeGeometry(.03,.16,5),BK);f.position.set(.04*(j-1),-.04,k*.06);f.rotation.x=k*1.4;cl.add(f)}arms.push({A,segs,k})});
const pud=new THREE.Mesh(new THREE.CircleGeometry(.75,18),new THREE.MeshBasicMaterial({color:'#020203',transparent:true,opacity:.85}));pud.rotation.x=-Math.PI/2;pud.position.y=.02;g.add(pud);
g.scale.setScalar(sc0||1);return{g,body,core,bumps,drips,arms,mouth,pud,x:0,z:0,yaw:0,ph:Math.random()*6,hp:3,stun:0,dead:false,atkCd:0}}
function s8fBlobPose(B,dt,mv){B.ph+=dt*(mv?7:2.5);const p=B.ph;B.g.position.set(B.x,0,B.z);B.g.rotation.y=B.yaw;B.body.position.y=.75+Math.abs(Math.sin(p))*(mv?.14:.04);B.body.scale.set(1+Math.sin(p*2)*.06,1-Math.sin(p*2)*.06,1+Math.sin(p*2)*.06);
B.bumps.forEach(q=>{q.b.position.y=q.y+Math.sin(T*3+q.ph)*.06});B.drips.forEach((d,i)=>{d.scale.y=1+Math.sin(T*2+i)*.3});B.arms.forEach(A=>{A.A.rotation.x=Math.sin(p+A.k)*.4*A.k;A.segs.forEach((s,j)=>{s.rotation.y=Math.sin(p*1.3+j)*.3})});B.mouth.scale.y=1+Math.max(0,Math.sin(T*6))*.5}
/* ---------- el campamento ---------- */
function s8fBuild(){const G=new THREE.Group();G.position.x=TX15;
const grass=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#24361f';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=['#2e4628','#1c2c18','#36522c'][i%3];x.fillRect(Math.random()*w,Math.random()*h,2,4)}});if(grass)grass.repeat.set(14,14);
const gr=new THREE.Mesh(new THREE.CircleGeometry(60,40),s8cMat('#24361f',{map:grass,roughness:1}));gr.rotation.x=-Math.PI/2;G.add(gr);
const dirt=new THREE.Mesh(new THREE.CircleGeometry(4,24),s8cMat('#3a2c20',{roughness:1}));dirt.rotation.x=-Math.PI/2;dirt.position.y=.01;G.add(dirt);
// árboles alrededor (bosque espeso)
const TR=s8cMat('#3a2a1c'),LV=[s8cMat('#1e3a22'),s8cMat('#244a28'),s8cMat('#183020')];
for(let i=0;i<70;i++){const a=i/70*6.283+Math.random()*.08,r=S8F_R+.8+Math.random()*9;if(Math.abs(a-4.712)<.12&&r<20)continue;const x=Math.cos(a)*r,z=Math.sin(a)*r,s=.8+Math.random()*.7;s8cCyl(G,.18*s,.28*s,3.2*s,TR,x,1.6*s,z,8);for(let j=0;j<3;j++){const c=new THREE.Mesh(new THREE.ConeGeometry((1.6-j*.35)*s,1.9*s,9),LV[(i+j)%3]);c.position.set(x,(3+j*1.05)*s,z);G.add(c)}}
// fogata: piedras, troncos, fuego
const fire=new THREE.Group();G.add(fire);for(let i=0;i<10;i++){const a=i/10*6.283;s8cSph(fire,.2,s8cMat('#6a6a6a'),Math.cos(a)*.85,.1,Math.sin(a)*.85,1.2,.7,1)}
const logs=[];for(let i=0;i<4;i++){const l=s8cCyl(fire,.09,.09,1.1,s8cMat('#4a3020'),0,.18,0,8);l.rotation.z=Math.PI/2;l.rotation.y=i*.8;logs.push(l)}
const flames=[];['#ff9a20','#ffcf40','#ff5a10'].forEach((c,i)=>{const f=new THREE.Mesh(new THREE.ConeGeometry(.42-i*.1,1.1-i*.2,10),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.85}));f.position.y=.6-i*.05;fire.add(f);flames.push(f)});fire.visible=true;
// troncos para sentarse
[[2.6,.3,0],[-.3,2.6,1.57],[-2.4,-.9,.4]].forEach(p=>{const l=s8cCyl(G,.25,.25,1.8,s8cMat('#5a3c26'),p[0],.25,p[1],10);l.rotation.z=Math.PI/2;l.rotation.y=p[2]});
// tienda de campaña
const tent=new THREE.Group();tent.position.set(-5.5,0,4.5);tent.rotation.y=.6;G.add(tent);const tm=new THREE.Mesh(new THREE.ConeGeometry(1.7,2,4,1,true),s8cMat('#c05a30',{side:THREE.DoubleSide}));tm.position.y=1;tm.rotation.y=Math.PI/4;tent.add(tm);s8cBox(tent,.04,1.8,.04,s8cMat('#333'),0,.9,0);
// mochilas, linterna y latas
s8cBox(G,.5,.6,.35,s8cMat('#4a6a8a'),3.6,.3,-2.5,.4);s8cBox(G,.45,.55,.3,s8cMat('#8a4a4a'),4.1,.28,-1.9,1);const lan=s8cCyl(G,.12,.14,.3,s8cMat('#c0a040',{emissive:'#806010'}),-3.6,.15,3,10);
// cielo con luna y estrellas
const moonM=new THREE.Mesh(new THREE.SphereGeometry(4,16,12),new THREE.MeshBasicMaterial({color:'#f4f0d8'}));moonM.position.set(-40,48,-60);G.add(moonM);
for(let i=0;i<160;i++){const a=Math.random()*6.283,e=.25+Math.random()*1.2;const s=new THREE.Mesh(new THREE.SphereGeometry(.25+Math.random()*.25,4,3),new THREE.MeshBasicMaterial({color:'#ffffff'}));s.position.set(Math.cos(a)*90*Math.cos(e),90*Math.sin(e),Math.sin(a)*90*Math.cos(e));G.add(s)}
// luciérnagas
const flies=[];for(let i=0;i<26;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.04,6,4),new THREE.MeshBasicMaterial({color:'#d8ff60'}));G.add(f);flies.push({m:f,a:Math.random()*6.283,r:4+Math.random()*9,y:.6+Math.random()*2,s:.2+Math.random()*.4})}
// camino de escape hacia el sur (para el final)
const path=new THREE.Mesh(new THREE.PlaneGeometry(3,40),s8cMat('#3a2c20',{roughness:1}));path.rotation.x=-Math.PI/2;path.position.set(1,.015,-20);G.add(path);
sc.add(G);return{G,fire,flames,flies,logs}}
/* ---------- la respuesta (botones + cuadrito para escribir) ---------- */
function s8fSecret(){try{if(localStorage.getItem('mm_pastelazo'))return true}catch(e){}try{return got.includes('s8_3')}catch(e){return false}}
function s8fClassify(t){const s=' '+String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ ]/g,' ').replace(/\s+/g,' ')+' ';const has=w=>s.includes(' '+w+' ')||s.includes(' '+w);
if(/ (te )?odio /.test(s)||has('odio'))return'hate';
if(/ no se /.test(s)||/ no lo se /.test(s)||/ no estoy seguro/.test(s))return'unsure';
if(/ jaja|jeje|pastel| xd /.test(s))return'laugh';
if(/ mas que amig/.test(s))return'yes';if(/ (mejor )?amig[oa]s? /.test(s)&&!/ mas que amig/.test(s))return'friend';
if(/ (no|nel|nop|nunca|jamas) /.test(s)||/ (callate|asco|guacala|feo|fea|tonto|tonta|ridiculo) /.test(s))return'no';
if(/ (si|sip|simon|claro|obvio|va|tambien|te quiero|me gustas|me encantas|yo igual|igual) /.test(s)||has('tambien me gust')||has('te amo'))return'yes';
return'?'}
function s8fShowUI(){if(s8fUI){s8fUI.style.display='flex';return}try{const d=document.createElement('div');d.style.cssText='position:fixed;left:50%;bottom:18px;transform:translateX(-50%);width:min(92vw,460px);background:rgba(20,10,24,.92);border:2px solid #ff7eb6;border-radius:18px;padding:12px;z-index:2147482000;display:flex;flex-direction:column;gap:8px;font:600 15px system-ui;color:#fff';
d.innerHTML='<div style="text-align:center">💬 ¿Qué le contestas a Kiko?</div><div style="display:flex;gap:6px"><input id="s8fIn" maxlength="80" placeholder="Escríbele lo que quieras…" style="flex:1;padding:10px;border-radius:12px;border:0;font:15px system-ui"><button id="s8fSend" style="padding:10px 12px;border-radius:12px;border:0;background:#ff7eb6;color:#fff;font-weight:800">Enviar</button></div><div id="s8fBtns" style="display:flex;gap:8px;justify-content:center"></div>';
document.body.appendChild(d);s8fUI=d;const send=()=>{const v=document.getElementById('s8fIn').value;if(!v.trim())return;s8fAnswer(s8fClassify(v),v)};document.getElementById('s8fSend').onclick=send;document.getElementById('s8fIn').onkeydown=e=>{if(e.key==='Enter')send();e.stopPropagation()};
const B=document.getElementById('s8fBtns');const mk=(t,bg,k)=>{const b=document.createElement('button');b.textContent=t;b.style.cssText='flex:1;padding:12px;border-radius:12px;border:0;background:'+bg+';color:#fff;font-weight:800;font-size:16px';b.onclick=()=>s8fAnswer(k,t);B.appendChild(b);return b};mk('💗 Sí','#d0407a','yes');mk('🤝 No','#3a5a9a','no');const sb=mk('😈 Te odio','#4a1020','hate');sb.id='s8fSec'}catch(e){}
try{document.getElementById('s8fSec').style.display=s8fSecret()?'block':'none'}catch(e){}}
function s8fHideUI(){try{if(s8fUI)s8fUI.style.display='none';const i=document.getElementById('s8fIn');if(i){i.value='';i.blur()}}catch(e){}}
function s8fAnswer(k,txt){if(s8fPh!==4||s8fAns)return;
if(k==='?'||k==='unsure'||k==='laugh'){s8fTries++;const R={'?':'🐒💗 Kiko: «¿Eso… es un sí o un no? 😳»',unsure:'🐒💗 Kiko: «¿No sabes? …Está bien, piénsalo. Pero dime algo, porfa.»',laugh:'🐒💗 Kiko: «¡Jaja! ¿Te acuerdas del pastel? Todavía tengo betún en la oreja… Pero ya, en serio: ¿sí o no? 😳»'};CAP.textContent=R[k];tone(500,700,.12,'sine',.04);try{document.getElementById('s8fIn').value=''}catch(e){}if(s8fTries>=4&&k==='?'){k='friend'}else return}
s8fAns=k;s8fHideUI();s8fPh=5}
/* ---------- golpes ---------- */
function s8fPunch(){if(!s8f||!s8fGo||!me||s8fPh!==7)return 0;let hit=0;const pw=(typeof vrPow!=='undefined'?vrPow:1);
s8fBlobs.forEach(B=>{if(B.dead||Math.hypot(B.x-me.x,B.z-me.z)>2.3)return;hit++;B.hp-=pw>1.7?2:1;B.stun=T+.5;const dx=B.x-me.x,dz=B.z-me.z,l=Math.hypot(dx,dz)||1;B.x+=dx/l*1.1;B.z+=dz/l*1.1;blood(B.x,.9,B.z,10,'#070707',.08,1.5);thud();shake=.35;if(B.hp<=0)s8fKillBlob(B)});return hit}
function s8fKillBlob(B){B.dead=true;B.g.visible=false;blackStain(B.x,B.z,.9);blood(B.x,.8,B.z,40,'#070707',.1,2.2);crash();const left=s8fBlobs.filter(q=>!q.dead).length;obj(left?'🖤 ¡Las gotas negras atacan! Quedan '+left:'');toast(left?'🖤 ¡Reventaste una gota! Quedan '+left:'🖤 ¡Ya no queda ninguna!',1.3)}
/* ---------- acción ---------- */
function s8fActLabel(){if(s8fPh===1&&s8fGot>=5&&Math.hypot(me.x-TX15,me.z)<3.2)return'🔥 Prender la fogata';if(s8fPh===2&&Math.hypot(me.x-TX15,me.z)<3.4)return'🪵 Sentarte junto a Kiko';return''}
function s8fAct(){const lb=s8fActLabel();if(!lb)return;if(s8fPh===1){s8fPh=15;return}if(s8fPh===2){s8fPh=3}}
/* ---------- update ---------- */
function s8fUpd(dt){if(!s8f||!me||!s8fG)return;const lit=s8fFire&&s8fFire.fire.visible;
sc.fog.color.set('#070a12');sc.background.set('#03050c');sc.fog.near=6;sc.fog.far=lit?40:26;amb.intensity=lit?.24:.14;try{moon.visible=false}catch(e){}pov=true;
const S=s8fL;if(S.LF){S.LF.intensity=lit?1.6+Math.sin(T*13)*.25+Math.sin(T*7.3)*.15:0}if(S.LP){S.LP.position.set(me.x+Math.cos(pyaw)*.5,2,me.z-Math.sin(pyaw)*.5);S.LP.intensity=lit?.25:.55}
if(s8fFire){s8fFire.flames.forEach((f,i)=>{f.scale.set(1+Math.sin(T*11+i)*.12,1+Math.sin(T*9+i*2)*.22,1+Math.sin(T*10+i)*.12);f.rotation.y+=dt*(1+i)});if(lit&&Math.random()<dt*8)s8cSpark(TX15+(Math.random()-.5)*.4,1,(Math.random()-.5)*.4,'#ffb030')}
s8fFlies.forEach((f,i)=>{f.a+=dt*f.s*.3;f.m.position.set(Math.cos(f.a)*f.r,f.y+Math.sin(T*2+i)*.3,Math.sin(f.a)*f.r);f.m.visible=Math.sin(T*3+i*1.7)>-.3});
// palitos para la fogata
s8fSticks.forEach(P=>{if(P.got)return;P.m.rotation.y+=dt;P.h.material.opacity=.15+Math.sin(T*4)*.08;if(s8fGo&&s8fPh===1&&Math.hypot(me.x-P.x,me.z-P.z)<1.3){P.got=true;P.m.visible=false;s8fGot++;tone(900,1300,.15,'sine',.05);obj(s8fGot<5?'🪵 Junta leña para la fogata ('+s8fGot+'/5)':'🔥 ¡Ya tienes la leña! Ve al centro y prende la fogata');
 const L=['🐒💗 Kiko: «¡Bien! Uno más… oye, ¿te puedo preguntar algo? …No, mejor luego.»','🐒💗 Kiko: «Eres muy rápido para juntar palitos… y para todo, la neta.»','🐒💗 Kiko: «¿Escuchaste eso? …Nah, debe ser el viento.»','🐒💗 Kiko: «Ya casi. Nico y Lucho van a llegar muertos de frío.»','🐒💗 Kiko: «¡Listo! Ahora sí, a prender esa fogata.»'];s8cSay(L[s8fGot-1],3.2)}});
// Kiko te sigue (o se va enojado)
const K=s8fKiko;if(K&&K.g.visible){if(K.mode==='follow'&&!cineCam){const d=Math.hypot(me.x-K.x,me.z-K.z);if(d>2.2){const sp=Math.min(d-2,(d>6?5:3.4)*dt);const ox=K.x,oz=K.z;K.x+=(me.x-K.x)/d*sp;K.z+=(me.z-K.z)/d*sp;if(!s8fOK(K.x,K.z)){K.x=ox;K.z=oz}K.walking=true;K.yaw=K.tyaw=Math.atan2(-(me.z-K.z),me.x-K.x)}else{K.walking=false;K.yaw=K.tyaw=Math.atan2(-(me.z-K.z),me.x-K.x)}}
 else if(K.mode==='fight'&&!cineCam){const tg=s8fBlobs.filter(b=>!b.dead).sort((a,b)=>Math.hypot(a.x-K.x,a.z-K.z)-Math.hypot(b.x-K.x,b.z-K.z))[0];if(tg){const d=Math.hypot(tg.x-K.x,tg.z-K.z);K.yaw=K.tyaw=Math.atan2(-(tg.z-K.z),tg.x-K.x);if(d>1.6){const sp=(s8fAns==='yes'?4.2:3.2)*dt;K.x+=(tg.x-K.x)/d*sp;K.z+=(tg.z-K.z)/d*sp;K.walking=true}else{K.walking=false;if(T>s8fKikoHit){s8fKikoHit=T+(s8fAns==='yes'?.9:1.6);tg.hp-=1;tg.stun=T+.5;blood(tg.x,.9,tg.z,6,'#070707',.07,1.2);try{thud()}catch(e){}if(tg.hp<=0)s8fKillBlob(tg)}}}else K.walking=false}
 else K.walking=false;try{pose(K,dt)}catch(e){}if(K.sit){K.g.position.y=-.35}}
[s8fNico,s8fLucho].forEach(c=>{if(c&&c.g.visible){try{pose(c,dt)}catch(e){}}});
// ruidos en el bosque
if(s8fGo&&s8fPh>=1&&s8fPh<=2&&T>s8fRust){s8fRust=T+9+Math.random()*8;try{noise(.4,.12,700)}catch(e){}if(Math.random()<.5)toast('👀 Algo se movió entre los árboles…',1.5)}
// gotas negras
if(s8fPh===7&&!cineCam&&!over){s8fBlobs.forEach(B=>{if(B.dead)return;const KK=s8fKiko;if(KK&&KK.grabbedBy===B&&!KK.safe){KK.x=B.x+Math.cos(B.yaw)*.9;KK.z=B.z-Math.sin(B.yaw)*.9;KK.walking=false;if(Math.random()<dt*3)blood(KK.x,1.2,KK.z,2,'#070707',.05,.5);s8fBlobPose(B,dt,false);return}const tg=(s8fSaveK&&KK&&!KK.safe)?KK:me;if(tg===KK&&KK.grabbedBy){const dx2=KK.x-B.x,dz2=KK.z-B.z,d2=Math.hypot(dx2,dz2);B.yaw=Math.atan2(-dz2,dx2);if(d2>2){B.x+=dx2/d2*2.4*dt;B.z+=dz2/d2*2.4*dt}s8fBlobPose(B,dt,d2>2);return}const dx=tg.x-B.x,dz=tg.z-B.z,d=Math.hypot(dx,dz);B.yaw=Math.atan2(-dz,dx);let mv=false;
 if(T>B.stun&&d>1){const sp=2.9*dt;B.x+=dx/d*sp;B.z+=dz/d*sp;mv=true}
 if(d<1.3&&T>B.stun&&T>B.atkCd){B.atkCd=T+1.6;if(tg===me){if(typeof dodgeT!=='undefined'&&T<dodgeT){}else if(blk8()){B.stun=T+1.2}else if(inv<=0)ch5Hurt('La sangre negra te atrapó.')}else if(!tg.grabbedBy){tg.grabbedBy=B;s8cSay('🐒💗 Kiko: «¡AAAH! ¡ME AGARRÓ! ¡AYÚDAME!»',2.4);try{bodyBlood(tg,4,'#050505')}catch(e){}}}
 s8fBlobPose(B,dt,mv)});if(s8fBlobs.every(b=>b.dead))s8fPh=8;if(s8fSaveK&&KK0()&&!s8fKiko.safe&&T>s8fGrabE)s8fPh=75}
else s8fBlobs.forEach(B=>{if(!B.dead)s8fBlobPose(B,dt,false)});
// VR: contestar con los botones (A = sí, B = no, X = secreto)
if(s8fPh===4&&typeof vrOn!=='undefined'&&vrOn){try{const P=vrPads(),R=P.right,L=P.left,bt=(g,i)=>!!(g&&g.buttons&&g.buttons[i]&&g.buttons[i].pressed);if(bt(R,4))s8fAnswer('yes','Sí');else if(bt(R,5))s8fAnswer('no','No');else if(bt(L,4)&&s8fSecret())s8fAnswer('hate','Te odio')}catch(e){}}}
/* ---------- limpiar ---------- */
function s8fClean(){s8f=false;s8fGo=false;try{s7cStop()}catch(e){}s8fHideUI();s8fHid.forEach(o=>o.visible=true);s8fHid=[];try{pov=s8fPov0}catch(e){}[s8fKiko,s8fNico,s8fLucho].forEach(c=>{if(c)try{sc.remove(c.g)}catch(e){}});s8fKiko=s8fNico=s8fLucho=null;s8fBlobs.forEach(B=>{try{sc.remove(B.g)}catch(e){}});s8fBlobs=[];s8fSticks.forEach(P=>{try{sc.remove(P.m)}catch(e){}});s8fSticks=[];if(s8fG)s8fG.visible=false}
function s8fBpm(){return 64}
function s8fMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
/* ---------- el capítulo ---------- */
async function gameS8f(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',TX15+3,-3,'mk');me.mode='none';pyaw=2.3;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=69;try{localStorage.setItem('mm_cap',69)}catch(e){}capBtn();s8f=true;s8fGo=false;s8fPh=0;s8fGot=0;s8fAns='';s8fTries=0;s8fSaveK=false;s8fGrabE=0;crouch=false;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-2;s8fPov0=pov;pov=true;try{setFov()}catch(e){}
CAP.textContent='Llegando al campamento…';await sleep(.05);
if(!s8fG){const B=s8fBuild();s8fG=B.G;s8fFire=B;s8fFlies=B.flies;const S=s8fL;S.LF=new THREE.PointLight('#ff9a40',1.6,22,1.6);S.LF.position.set(0,1.3,0);s8fG.add(S.LF);S.LM=new THREE.PointLight('#8aa0d0',.5,80,1);S.LM.position.set(-20,30,-20);s8fG.add(S.LM);S.LP=new THREE.PointLight('#fff2d8',.5,8,1.8);sc.add(S.LP)}
s8fG.visible=true;s8fFire.fire.visible=false;
s8fHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight)&&o.visible&&o!==s8fL.LP){let p=o,mine=false;while(p){if(p===s8fG){mine=true;break}p=p.parent}if(!mine){o.visible=false;s8fHid.push(o)}}});
try{if(!s7cTr.rob)s7cLd=false;s7cLoadTr()}catch(e){}
// leña por el claro
s8fSticks=[];for(let i=0;i<5;i++){const a=i/5*6.283+.5+Math.random()*.4,r=7+Math.random()*5;const x=TX15+Math.cos(a)*r,z=Math.sin(a)*r;const m=new THREE.Group();m.position.set(x,.15,z);sc.add(m);for(let j=0;j<3;j++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.8,6),s8cMat('#6a4a2a'));l.rotation.z=Math.PI/2;l.rotation.y=j*.9;l.position.y=j*.06;m.add(l)}const h=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),new THREE.MeshBasicMaterial({color:'#ffd060',transparent:true,opacity:.2}));m.add(h);s8fSticks.push({m,h,x,z,got:false})}
// los amigos (modelos: Kiko tierno, Nico y Lucho serios)
const mkF=(col,x,z,cute)=>{mkCuteF=cute;let c;try{c=mkChar(col,TX15+x,z,'mk')}finally{mkCuteF=null}chars=chars.filter(q=>q!==c);c.x=c.lx=TX15+x;c.z=c.lz=z;c.mode='none';return c};
s8fKiko=mkF('#ff7eb6',2,-1.5,true);try{s8cKikoPin(s8fKiko)}catch(e){}s8fKiko.mode='stay';s8fNico=mkF('#7a6a8a',4.5,-.5,false);s8fLucho=mkF('#9a8a6a',4.5,1,false);try{const hm=new THREE.Mesh(new THREE.SphereGeometry(.34,12,8,0,6.3,0,1.5),s8cMat('#e8c33a'));hm.position.set(0,.18,0);s8fLucho.hdG.add(hm)}catch(e){}
[s8fNico,s8fLucho,s8fKiko].forEach(c=>{c.yaw=c.tyaw=Math.atan2(-(me.z-c.z),me.x-c.x)});
s8fBlobs=[];
me.x=me.lx=TX15+3;me.z=me.lz=-3;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🐒 TEMPORADA 8 · CAPÍTULO 7';await sleep(2.2);CAP.textContent='LA FOGATA';await sleep(2.4);CAP.className='';CAP.textContent='';
cineCam=dt=>{handsG.visible=false;V1.set(TX15+6,2.2,-5);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX15+3,1.2,-.5)};skipOn();await fadeTo(0,1.2);
if(!await s8cLines(['Después de salir del laboratorio, los cuatro acamparon en el bosque.','🐒 Lucho: «Nico y yo vamos por comida y agua. Ustedes cuiden el campamento.»','🐒 Lucho (en voz baja): «Y tú… no le des la espalda a Kiko. Su copia casi te mata, ¿te acuerdas?»','🐒💗 Kiko: «¡Te estoy oyendo! …Yo no soy mi copia.»','🐒 Nico: «Ajá. Eso mismo diría una copia.» · 🐒 Lucho: «Prendan una fogata. Y no hagan nada raro.»','Nico y Lucho se metieron al bosque… y te quedaste solo con Kiko.','🐒💗 Kiko: «…Me odian, ¿verdad? Bueno, poquito. Medio me odian.»'],3.2)){skipOff();return}skipOff();
s8fNico.g.visible=false;s8fLucho.g.visible=false;cineCam=null;s8fKiko.mode='follow';
s8fPh=1;s8fGo=true;obj('🪵 Junta leña para la fogata (0/5)');s8cSay('🐒💗 Kiko: «¿Me ayudas con la leña? Yo te sigo.»',3);
await until(()=>over||s8fPh===15);if(over)return;
/* prender la fogata */
s8fFire.fire.visible=true;tone(200,600,.8,'sawtooth',.04);noise(.6,.25,2000);for(let i=0;i<30;i++)s8cSpark(TX15,.6,0,'#ffb030');s8fPh=2;obj('🪵 Siéntate junto a Kiko en los troncos');s8fKiko.mode='stay';s8fKiko.x=TX15-.3;s8fKiko.z=2.3;s8fKiko.yaw=s8fKiko.tyaw=-Math.PI/2;s8cSay('🔥 ¡La fogata quedó perfecta!',2);
await until(()=>over||s8fPh===3);if(over)return;
/* la plática */
s8fGo=false;const K=s8fKiko;me.x=TX15+2.3;me.z=.9;pyaw=Math.atan2(-(K.z-me.z),K.x-me.x);K.x=TX15+.4;K.z=2.4;K.yaw=K.tyaw=Math.atan2(-(me.z-K.z),me.x-K.x);
cineCam=dt=>{handsG.visible=false;V1.set(TX15+3.6,1.5,-.6);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX15+1.2,1,1.6)};skipOn();
await s8cLines(['Se sentaron junto al fuego. Solo se oían los grillos… y el fuego.','🐒💗 Kiko: «Oye… ¿sabes qué? Yo ya te conocía. Desde antes de todo.»','🐒💗 Kiko: «Cuando estabas solo en la ciudad destruida, yo estaba escondido en un edificio. Te vi aguantar a TODOS los monstruos.»','🐒💗 Kiko: «Pensé: si él no se rinde… yo tampoco. Por ti seguí vivo.»','🐒💗 Kiko: «Nico y Lucho no me creen… pero tú sí me sacaste de esa cápsula.»','🐒💗 Kiko: «Y… lo que escribí en el diario… era verdad.»','🐒💗 Kiko: «Me gustas. …Ya. Lo dije.» 💗'],3.4);skipOff();if(over)return;
s8fPh=4;CAP.textContent='🐒💗 Kiko te mira, nerviosísimo…';s8fShowUI();
await until(()=>over||s8fPh===5);s8fHideUI();if(over)return;
/* la reacción */
const ans=s8fAns;try{localStorage.setItem('mm_kiko7',ans)}catch(e){}skipOn();const hearts=()=>{for(let i=0;i<24;i++)s8cSpark(K.x,1.6,K.z,i%2?'#ff7eb6':'#ffd0e4')};
if(ans==='yes'){await s8cLines(['🐒💗 Kiko: «¿En serio? …¿EN SERIO?» 😳','Kiko se puso rojo, se rió nervioso… y te dio un abrazo bien fuerte.','🐒💗 Kiko: «Gracias. Ahora sí siento que puedo con lo que sea.» 💗'],3.2);hearts();try{unlock('s8_7a')}catch(e){}}
else if(ans==='friend'){await s8cLines(['🐒💗 Kiko: «…Amigos. Sí. Está bien.»','Se quedó callado un momento… y luego sonrió de verdad.','🐒💗 Kiko: «Mejor amigos para siempre, ¿eh? Eso también vale un montón.»'],3.2);try{unlock('s8_7b')}catch(e){}}
else if(ans==='no'){await s8cLines(['🐒💗 Kiko: «¡¿Neta?!»','🐒💗 Kiko: «…Ya. Como quieras.»','Kiko se levantó enojado, se fue al otro lado de la fogata y no te volvió a hablar.'],3.2);K.x=TX15-2.6;K.z=-1;K.yaw=K.tyaw=Math.PI/2;try{unlock('s8_7c')}catch(e){}}
else if(ans==='hate'){await s8cLines(['🐒💗 Kiko: «…¿Qué?»','Se le llenaron los ojos de lágrimas… y luego se enojó MUCHO.','🐒💗 Kiko: «¡¿Después de todo lo que pasé encerrado?! ¡Ojalá nunca me hubieras sacado de esa cápsula!»','Kiko se fue corriendo al bosque… solo, de noche.'],3.2);K.x=TX15+1;K.z=-12;K.yaw=K.tyaw=Math.PI/2;s8fSaveK=true;try{unlock('s8_7d')}catch(e){}}
skipOff();if(over)return;
/* algo se mueve en la oscuridad: las gotas negras */
await s8cLines(['…','Entonces, entre los árboles, algo hizo «blob… blob…»'],2.6);if(over)return;
const spots=ans==='hate'?[[1,-14.2],[-3,-13],[5,-12.5],[-6,-9]]:[[9,9],[-10,6],[-9,-8],[8,-10],[0,13]];
spots.forEach(p=>{const B=mkBlob(1);sc.add(B.g);B.x=TX15+p[0];B.z=p[1];B.stun=T+2;s8fBlobs.push(B);for(let i=0;i<10;i++)s8cSpark(B.x,.6,B.z,'#101010')});
const B0=s8fBlobs[0];cineCam=dt=>{handsG.visible=false;V1.set(me.x,2,me.z);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(B0.x,.9,B0.z)};shake=.8;tone(70,40,1.2,'sawtooth',.07);
CAP.className='furia';CAP.textContent='🖤 ¡GOTAS DE SANGRE NEGRA!';await sleep(2);CAP.className='';if(over)return;
if(ans==='hate'){s8cSay('🐒💗 Kiko (a lo lejos): «¡AYUDAAA!» · 🏃 ¡Tienes 30 segundos para salvarlo!',3.6);K.mode='stay';s8fGrabE=T+30;obj('🏃 ¡Salva a Kiko de las gotas negras! (en el bosque del sur) · ⏳ 30 s')}
else{K.mode='fight';const t={yes:'🐒💗 Kiko: «¡Juntos les ganamos! ¡Vamos!»',friend:'🐒💗 Kiko: «¡A darle, mejor amigo!»',no:'🐒💗 Kiko: «¡No creas que lo hago por ti, eh!»'}[ans];s8cSay(t,3);obj('🖤 ¡Las gotas negras atacan! Quedan '+s8fBlobs.length)}
cineCam=null;s8fPh=7;s8fGo=true;try{s7cPlay('rob')}catch(e){}
if(ans==='hate'){await until(()=>over||Math.hypot(me.x-K.x,me.z-K.z)<4||s8fPh===75);if(over)return;
 if(s8fPh===75){/* no llegaste: la gota se lleva a Kiko… y él la mata solo */s8fGo=false;try{s7cStop()}catch(e){}const H=K.grabbedBy||s8fBlobs.find(b=>!b.dead);s8fBlobs.forEach(b=>{if(b!==H){b.dead=true;b.g.visible=false}});
  cineCam=dt=>{handsG.visible=false;V1.set(TX15+3,3,-6);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(H?H.x:K.x,.8,H?H.z:K.z)};
  const t0=T;await until(()=>{const a=Math.min(1,(T-t0)/2.6);if(H){H.x=TX15+1+a*0;H.z=-12-a*10;H.yaw=Math.PI/2;s8fBlobPose(H,1/60,true);K.x=H.x;K.z=H.z+.9}return a>=1||over});if(over)return;
  CAP.className='furia';CAP.textContent='⏳ Se acabó el tiempo… la gota se llevó a Kiko al bosque.';await sleep(2.6);CAP.className='';if(over)return;await fadeTo(1,.8);if(over)return;
  if(H){H.x=TX15+1;H.z=-27;H.yaw=0;H.g.visible=true}K.x=TX15+2.2;K.z=-27;K.grabbedBy=null;K.yaw=K.tyaw=Math.PI;try{pose(K,.016)}catch(e){}
  cineCam=dt=>{handsG.visible=false;V1.set(TX15+1.6,1.6,-23.5);cam.position.lerp(V1,Math.min(1,dt*3));cam.lookAt(TX15+1.6,1,-27)};await fadeTo(0,.8);skipOn();
  await s8cLines(['En lo más oscuro del bosque, la gota soltó a Kiko para comérselo…','🐒💗 Kiko: «…No. Ya me cansé. Ya me cansé de TODO.»'],3);if(over)return;
  crash();shake=1.4;flash=.5;if(H){blood(H.x,.8,H.z,70,'#070707',.12,2.6);blackStain(H.x,H.z,1.6);H.g.visible=false;H.dead=true}try{bodyBlood(K,8,'#050505')}catch(e){}CAP.className='furia';CAP.textContent='¡¡SPLASH!!';await sleep(1.4);CAP.className='';if(over)return;
  await s8cLines(['Kiko reventó a la gota negra él solo, con sus propias manos.','🐒💗 Kiko: «Nadie me controla. Ni la sangre negra… ni nadie.»','🐒💗 Kiko: «¿Ni siquiera viniste por mí? …Está bien. Ya no necesito a nadie.»','🐒💗 Kiko: «Y la próxima vez que me veas… no voy a ser tu amigo.»','Kiko se fue caminando hacia la oscuridad, lleno de sangre negra… y no volteó.'],3.3);skipOff();if(over)return;
  await fadeTo(1,.8);if(over)return;s8fBlobs.forEach(b=>{b.dead=true;b.g.visible=false});K.g.visible=false;s8fNico.g.visible=true;s8fLucho.g.visible=true;me.x=TX15+2;me.z=-1;s8fNico.x=me.x+2;s8fNico.z=me.z+1.5;s8fLucho.x=me.x+2.5;s8fLucho.z=me.z-.5;[s8fNico,s8fLucho].forEach(c=>{c.yaw=c.tyaw=Math.atan2(-(me.z-c.z),me.x-c.x)});
  cineCam=dt=>{handsG.visible=false;V1.set(me.x-1.5,2.1,me.z-2.2);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(me.x+1,1.2,me.z+.6)};await fadeTo(0,.8);skipOn();
  await s8cLines(['🐒 Lucho: «Ya regresamos… ¿y Kiko?»','…','🐒 Nico: «…Se fue, ¿verdad? Siempre supe que no era de fiar.» · 🐒 Lucho: «Nico… cállate.»','🐒 Nico: «Encontramos un rastro de sangre negra que va hacia el norte. Algo GIGANTE.»'],3.3);skipOff();if(over)return;
  try{unlock('s8_7e')}catch(e){}try{localStorage.setItem('mm_kiko7','gone')}catch(e){}await fadeTo(1,1);cineCam=null;s8fClean();await fadeTo(0,.3);
  showMenu('🐒 TEMPORADA 8 · CAPÍTULO 7','LA FOGATA\nTe quedaste solo con Kiko y te dijo que le gustabas… y tú le dijiste que lo odiabas.\nSe fue corriendo al bosque, una gota negra lo atrapó… y no llegaste a tiempo.\n💔 Final secreto: Lo dejaste ir. Kiko reventó a la gota él solo, sin que nadie lo controlara… y se volvió MALO.\n«La próxima vez que me veas, no voy a ser tu amigo.»\nContinuará: Temporada 8 · Capítulo 8.','Jugar otra vez',null);return}
 if(K.grabbedBy){const H=K.grabbedBy;K.grabbedBy=null;s8fKillBlob(H);s8cSay('💥 ¡Le pegaste a la gota y soltó a Kiko!',1.6)}K.safe=true;K.mode='fight';s8cSay('🐒💗 Kiko: «¿…Viniste por mí? …Igual sigo enojado. ¡Pero pégales!»',3.4);obj('🖤 ¡Revienta las gotas negras! Quedan '+s8fBlobs.filter(b=>!b.dead).length)}
await until(()=>over||s8fPh===8);if(over)return;try{s7cStop()}catch(e){}
/* final */
s8fGo=false;K.mode='stay';s8fNico.g.visible=true;s8fLucho.g.visible=true;s8fNico.x=me.x+2;s8fNico.z=me.z+1.5;s8fLucho.x=me.x+2.5;s8fLucho.z=me.z-.5;[s8fNico,s8fLucho].forEach(c=>{c.yaw=c.tyaw=Math.atan2(-(me.z-c.z),me.x-c.x)});K.x=me.x-1.3;K.z=me.z+1.6;K.yaw=K.tyaw=Math.atan2(-(me.z-K.z),me.x-K.x);
cineCam=dt=>{handsG.visible=false;V1.set(me.x-1.5,2.1,me.z-2.2);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(me.x+1,1.2,me.z+.6)};skipOn();
const endL={yes:['🐒 Lucho: «¿Qué pasó aquí? …¿Y por qué Kiko está tan sonriente?» 🤨','🐒💗 Kiko: «Nada, nada…» 💗','🐒 Nico: «Mmm. Te estoy vigilando, Kiko.»'],friend:['🐒 Lucho: «¿Qué pasó aquí? ¿Kiko te hizo algo?»','🐒💗 Kiko: «¡Oye! Peleé con ellos… ¡pregúntale!»','🐒 Lucho: «…Bueno. Igual no me caes bien.»'],no:['🐒 Lucho: «¿Qué pasó aquí? …¿Por qué Kiko anda de malas?»','🐒 Nico: «Siempre anda de malas.» · 🐒💗 Kiko: «¡OIGAN!»'],hate:['🐒 Lucho: «¿Qué pasó aquí? ¿Por qué Kiko estaba en el bosque?»','🐒 Nico: «Te dije que no era de fiar… ¿se escapó?»','🐒💗 Kiko: «¡No me escapé! …Él me salvó. Aunque me dijo cosas feas.»']}[ans]||[];
await s8cLines([...endL,'🐒 Nico: «Encontramos algo en el bosque… un rastro de sangre negra. Va hacia el norte.»','🐒 Nico: «Y no son gotas… es algo GIGANTE.»'],3.3);skipOff();if(over)return;
await fadeTo(1,1);cineCam=null;s8fClean();await fadeTo(0,.3);
const fin={yes:'💗 Final: Corazón valiente. Le dijiste que sí, y Kiko peleó más fuerte que nunca.',friend:'🤝 Final: Amigos para siempre. Kiko se quedó como tu mejor amigo.',no:'😠 Final: Le dijiste que no y Kiko se enojó… pero igual peleó a tu lado.',hate:'😈 Final secreto: Corazón de piedra. Le dijiste que lo odiabas, se fue al bosque… y aun así fuiste a salvarlo.'}[ans]||'';
showMenu('🐒 TEMPORADA 8 · CAPÍTULO 7','LA FOGATA\nNico y Lucho se fueron por comida y te quedaste solo con Kiko en el campamento.\nJuntaron leña, prendieron la fogata… y Kiko te contó que te conocía desde antes, y que le gustabas.\n'+fin+'\nEntonces salieron las gotas de sangre negra del bosque.\nNico encontró un rastro: algo GIGANTE va hacia el norte…\nContinuará: Temporada 8 · Capítulo 8.','Jugar otra vez',null)}
