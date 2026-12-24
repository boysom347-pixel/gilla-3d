/* ---------- TEMPORADA 8 · capítulo 8: LO GIGANTE DEL NORTE (la presa y la Madre) ---------- */
var TX16=46000,s8h=false,s8hGo=false,s8hG=null,s8hHid=[],s8hPh=0,s8hTeam=[],s8hTrail=[],s8hTrT=0,s8hBlobs=[],s8hMom=null,s8hSlam=null,s8hSlamT=0,s8hLampT=0,s8hL={},s8hPov0=true,s8hKiko7='',s8hDawn=0,s8hSun=null,s8hKikoTease=null,s8hFx=[];
const S8H_R=[[0,68.5,-3.5,3.5],[66.5,71.5,-62,3.5],[62,76,-71,-61.5]];
function s8hOK(x,z){const lx=x-TX16;if(typeof modFly!=='undefined'&&modFly)return lx>-5&&lx<120&&z>-80&&z<20;const m=.35;for(const r of S8H_R)if(lx>r[0]+m&&lx<r[1]-m&&z>r[2]+m&&z<r[3]-m)return true;return false}
function s8hKikoEnd(){try{const v=localStorage.getItem('mm_kiko7');if(v)return v}catch(e){}try{if(got.includes('s8_7e'))return'gone'}catch(e){}return'friend'}
/* ---------- 🖤 LA MADRE de la sangre negra ---------- */
function mkMadre(){const M=mkCharco();// más caras, más tentáculos, corona enorme
const BK=new THREE.MeshStandardMaterial({color:'#040406',roughness:.05,metalness:.45}),GR=s8cMat('#8a8e94',{roughness:.6});
for(let i=0;i<8;i++){const a=i/8*6.283+.2,y=(i%3-1)*.25;const f=new THREE.Group();f.position.set(Math.cos(a)*.63,y,Math.sin(a)*.63);f.rotation.y=-a;M.body.add(f);s8cSph(f,.12,GR,0,0,0,.45,1,1);[-1,1].forEach(k=>s8cSph(f,.03,new THREE.MeshBasicMaterial({color:'#050505'}),.05,.03,k*.045))}
const big=[];for(let i=0;i<4;i++){const a=i/4*6.283+.8;const t=new THREE.Group();t.position.set(Math.cos(a)*.55,.1,Math.sin(a)*.55);M.body.add(t);let p=t;const segs=[];for(let j=0;j<8;j++){const s=new THREE.Group();s.position.set(j?.2:0,0,0);p.add(s);s8cSph(s,.13-j*.012,BK,.1,0,0,1.5,1,1);segs.push(s);p=s}t.rotation.y=-a;t.rotation.z=.6;big.push({t,segs,ph:i*1.3})}
const eye=s8cSph(M.body,.2,new THREE.MeshBasicMaterial({color:'#ff2030'}),.62,.42,0,.35,1,1);M.big=big;M.eyeB=eye;return M}
function s8hMomPose(M,dt){s8gMonPose(M,dt,false);M.big.forEach(q=>q.segs.forEach((s,j)=>{s.rotation.z=Math.sin(T*1.6+q.ph+j*.5)*.28;s.rotation.y=Math.cos(T*1.2+q.ph+j*.4)*.22}));M.eyeB.scale.y=.6+Math.abs(Math.sin(T*.7))*.5}
/* ---------- el bosque, la presa y el embalse negro ---------- */
function s8hBuild(){const G=new THREE.Group();G.position.x=TX16;
const grass=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#1e2c1a';x.fillRect(0,0,w,h);for(let i=0;i<500;i++){x.fillStyle=['#26381f','#172414','#2c4224'][i%3];x.fillRect(Math.random()*w,Math.random()*h,2,4)}});if(grass)grass.repeat.set(20,8);
const gr=new THREE.Mesh(new THREE.PlaneGeometry(80,40),s8cMat('#1e2c1a',{map:grass,roughness:1}));gr.rotation.x=-Math.PI/2;gr.position.set(33,0,0);G.add(gr);
const trail=new THREE.Mesh(new THREE.PlaneGeometry(68,3.2),s8cMat('#3a2c20',{roughness:1}));trail.rotation.x=-Math.PI/2;trail.position.set(33,.01,0);G.add(trail);
const TR=s8cMat('#33261a'),LV=[s8cMat('#1a3420'),s8cMat('#204226'),s8cMat('#142a18')];
for(let i=0;i<140;i++){const x=Math.random()*66,side=Math.random()<.5?-1:1,z=side*(4.5+Math.random()*14),s=.8+Math.random()*.8;s8cCyl(G,.18*s,.28*s,3.2*s,TR,x,1.6*s,z,7);for(let j=0;j<3;j++){const c=new THREE.Mesh(new THREE.ConeGeometry((1.5-j*.35)*s,1.8*s,8),LV[(i+j)%3]);c.position.set(x,(3+j)*s,z);G.add(c)}}
// rastro de sangre negra por el camino
const drops=[];for(let i=0;i<26;i++){const d=new THREE.Mesh(new THREE.CircleGeometry(.25+Math.random()*.35,12),new THREE.MeshBasicMaterial({color:'#050505'}));d.rotation.x=-Math.PI/2;d.position.set(3+i*2.4,.02,(Math.random()-.5)*2);G.add(d);drops.push(d)}
// la presa: cortina de concreto, barandal y torre
const CON=s8cMat('#8e8a80',{roughness:.9}),CON2=s8cMat('#6e6a62',{roughness:.9}),RAIL=s8cMat('#4a4e54',{metalness:.6});
s8cBox(G,5,.4,66,CON,69,-.2,-29.5);s8cBox(G,9,16,66,CON2,67.5,-8.4,-29.5);
for(let z=-61;z<3;z+=2){if(z<-4)s8cBox(G,.08,1,.08,RAIL,66.7,.5,z);s8cBox(G,.08,1,.08,RAIL,71.3,.5,z)}s8cBox(G,.06,.06,57,RAIL,66.7,1,-32.5);s8cBox(G,.06,.06,64,RAIL,71.3,1,-29);
for(let i=0;i<8;i++){s8cBox(G,.3,.15,.3,s8cMat('#ffd060',{emissive:'#604010'}),69,.1,-55+i*7.5)}
// la caseta al final, donde está el diario del Doctor
const bt=new THREE.Group();bt.position.set(69,0,-66.5);G.add(bt);s8cBox(bt,13,.3,9,CON,0,-.15,0);s8cBox(bt,5,3,4,s8cMat('#a8a49a'),0,1.5,-2.2);s8cBox(bt,5.4,.25,4.4,s8cMat('#6a3a2a'),0,3.1,-2.2);s8cBox(bt,1,2,.1,s8cMat('#4a3020'),0,1,-.15);
const tw=new THREE.Group();tw.position.set(74,0,-67);G.add(tw);s8cBox(tw,2.4,12,2.4,CON2,0,6,0);s8cBox(tw,3,.4,3,CON,0,12.2,0);
// el embalse de sangre negra y el río de abajo
const res=new THREE.Mesh(new THREE.PlaneGeometry(150,160),new THREE.MeshStandardMaterial({color:'#030304',roughness:.05,metalness:.6}));res.rotation.x=-Math.PI/2;res.position.set(147,-3,-30);G.add(res);
const riv=new THREE.Mesh(new THREE.PlaneGeometry(60,140),s8cMat('#1a2c24',{roughness:.4}));riv.rotation.x=-Math.PI/2;riv.position.set(33,-16,-60);G.add(riv);
// montañas al fondo
for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(22+Math.random()*14,30+Math.random()*20,7),s8cMat('#141a1c'));m.position.set(120+Math.random()*80,-3,-110+i*28);G.add(m)}
// sol (para el amanecer)
const sun=new THREE.Mesh(new THREE.SphereGeometry(9,20,14),new THREE.MeshBasicMaterial({color:'#ffd27a'}));sun.position.set(200,-30,-40);G.add(sun);s8hSun=sun;
sc.add(G);return{G,drops,res}}
/* ---------- golpes y la luz de Lucho ---------- */
function s8hPunch(){if(!s8h||!s8hGo||!me)return 0;let hit=0;const pw=(typeof vrPow!=='undefined'?vrPow:1);
s8hBlobs.forEach(B=>{if(B.dead||Math.hypot(B.x-me.x,B.z-me.z)>2.3)return;hit++;B.hp-=pw>1.7?2:1;B.stun=T+.5;const dx=B.x-me.x,dz=B.z-me.z,l=Math.hypot(dx,dz)||1;B.x+=dx/l;B.z+=dz/l;blood(B.x,.9,B.z,10,'#070707',.08,1.5);try{thud()}catch(e){}shake=.35;if(B.hp<=0){B.dead=true;B.g.visible=false;blackStain(B.x,B.z,.8);blood(B.x,.8,B.z,30,'#070707',.1,2);try{crash()}catch(e){}}});return hit}
function s8hActLabel(){if((s8hPh===1||s8hPh===4)&&T>s8hLampT)return'🔦 ¡Luz de Lucho!';if(s8hPh===1||s8hPh===4)return'🔦 Recargando… '+Math.ceil(s8hLampT-T)+'s';return''}
function s8hAct(){if(!(s8hPh===1||s8hPh===4)||T<s8hLampT)return;s8hLampT=T+6;flash=.7;tone(1800,600,.4,'square',.06);noise(.2,.2,8000);let n=0;s8hBlobs.forEach(B=>{if(!B.dead&&Math.hypot(B.x-me.x,B.z-me.z)<9){B.stun=T+3;n++;for(let i=0;i<8;i++)s8cSpark(B.x,1,B.z,'#fff6c0')}});
if(s8hPh===4){toast('🔦 …¡La Madre ni se inmutó! ¡Es demasiado grande! ¡CORRE!',1.6);if(s8hMom)s8hMom.ign=(s8hMom.ign||0)+1}else toast(n?'🔦 ¡La luz las quemó! ('+n+')':'🔦 No hay gotas cerca',1.2)}
function s8hHud(){let t='';if(s8hPh===1||s8hPh===4)t+=T>s8hLampT?'  🔦 lista':'  🔦 '+Math.ceil(s8hLampT-T)+'s';if(s8hPh===4)t+='  🌅 '+Math.max(0,Math.round((-me.z+3)/64*100))+'%';return t}
/* ---------- update ---------- */
function s8hUpd(dt){if(!s8h||!me||!s8hG)return;const a=s8hDawn;
const night=new THREE.Color('#05070d'),day=new THREE.Color('#e8a070');const c=night.clone().lerp(day,a);sc.fog.color.copy(c);sc.background.copy(c);sc.fog.near=8+a*20;sc.fog.far=60+a*140;amb.intensity=.2+a*.7;try{moon.visible=false}catch(e){}pov=true;
const S=s8hL;if(S.LP)S.LP.position.set(me.x+Math.cos(pyaw)*.5,2.2,me.z-Math.sin(pyaw)*.5);if(S.LS){S.LS.intensity=a*2.2}if(s8hSun)s8hSun.position.y=-30+a*48;
// equipo
if(T>s8hTrT){s8hTrT=T+.2;const L=s8hTrail[s8hTrail.length-1];if(!L||Math.hypot(L[0]-me.x,L[1]-me.z)>.5)s8hTrail.push([me.x,me.z]);if(s8hTrail.length>90)s8hTrail.shift()}
s8hTeam.forEach((c,i)=>{if(!c.g.visible)return;if(!cineCam&&s8hGo){const want=2+i*1.4,d=Math.hypot(me.x-c.x,me.z-c.z);const p=s8hTrail[Math.max(0,s8hTrail.length-1-(4+i*3))]||[me.x,me.z];const ex=p[0]-c.x,ez=p[1]-c.z,ed=Math.hypot(ex,ez);if(d>want&&ed>.3){const sp=Math.min(ed,(d>7?5.8:4.7)*dt);c.x+=ex/ed*sp;c.z+=ez/ed*sp;c.walking=true;c.yaw=c.tyaw=Math.atan2(-ez,ex)}else c.walking=false;if(d>22){c.x=me.x-Math.cos(pyaw)*want;c.z=me.z+Math.sin(pyaw)*want}}else c.walking=false;try{pose(c,dt)}catch(e){}});
if(s8hKikoTease&&s8hKikoTease.g.visible){s8hKikoTease.walking=false;try{pose(s8hKikoTease,dt)}catch(e){}s8hKikoTease.g.position.y=s8hKikoTease.fy||0}
// gotas
s8hBlobs.forEach(B=>{if(B.dead)return;let mv=false;if(s8hGo&&!cineCam&&!over&&T>B.stun){const dx=me.x-B.x,dz=me.z-B.z,d=Math.hypot(dx,dz);B.yaw=Math.atan2(-dz,dx);if(d>1){B.x+=dx/d*2.9*dt;B.z+=dz/d*2.9*dt;mv=true}if(d<1.3&&T>B.atkCd){B.atkCd=T+1.6;if(typeof dodgeT!=='undefined'&&T<dodgeT){}else if(blk8())B.stun=T+1.2;else if(inv<=0)ch5Hurt('Las gotas negras te atraparon.')}}s8fBlobPose(B,dt,mv)});
// la Madre
const M=s8hMom;if(M&&M.g.visible){if(!M.sink){M.z+=(Math.max(-62,Math.min(3,me.z))-M.z)*Math.min(1,dt*.6)}M.g.position.set(M.x,M.fy||0,M.z);M.yaw=Math.PI;s8hMomPose(M,dt);M.g.position.y=M.fy||0}
// tentazos en la cortina de la presa
if(s8hPh===4&&s8hGo&&!cineCam&&!over){if(!s8hSlam&&T>s8hSlamT){const lead=-Math.sin(pyaw)*2.2;const tx=TX16+69+(Math.random()-.5)*2.4,tz=Math.max(-60,Math.min(2,me.z+lead+(Math.random()-.5)*2));const ring=new THREE.Mesh(new THREE.RingGeometry(1.2,1.6,24),new THREE.MeshBasicMaterial({color:'#ff2020',transparent:true,opacity:.8,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.position.set(tx,.05,tz);sc.add(ring);
 const ten=new THREE.Group();for(let j=0;j<10;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(.5-j*.03,10,8),new THREE.MeshStandardMaterial({color:'#050507',roughness:.05,metalness:.4}));s.position.y=j*1.1;ten.add(s)}ten.position.set(tx+6,14,tz);ten.rotation.z=.6;sc.add(ten);s8hSlam={x:tx,z:tz,ring,ten,t0:T};tone(220,120,.3,'square',.04)}
 if(s8hSlam){const S2=s8hSlam,t=T-S2.t0;S2.ring.material.opacity=.4+Math.sin(T*20)*.4;if(t<1.1){S2.ten.position.set(S2.x+6-t*3,14-t*6,S2.z);S2.ten.rotation.z=.6+t*.5}else if(t<1.3){S2.ten.position.set(S2.x+1.5,1,S2.z);S2.ten.rotation.z=1.5;if(!S2.hit){S2.hit=1;try{crash()}catch(e){}shake=1;for(let i=0;i<14;i++)s8cSpark(S2.x,.4,S2.z,i%2?'#8e8a80':'#050505');blackStain(S2.x,S2.z,.9);if(Math.hypot(me.x-S2.x,me.z-S2.z)<1.7&&inv<=0){if(typeof dodgeT!=='undefined'&&T<dodgeT)toast('💨 ¡Lo esquivaste por poquito!',.9);else ch5Hurt('Un tentáculo de la Madre te aplastó.')}}}
 else{S2.ten.position.y+=dt*20;if(t>2){sc.remove(S2.ring);sc.remove(S2.ten);s8hSlam=null;s8hSlamT=T+(me.z<-40?.6:1.1)}}}
 if(me.z-0<-60.5)s8hPh=5}}
function s8hClean(){s8h=false;s8hGo=false;try{s7cStop()}catch(e){}s8hHid.forEach(o=>o.visible=true);s8hHid=[];try{pov=s8hPov0}catch(e){}s8hTeam.forEach(c=>{try{sc.remove(c.g)}catch(e){}});s8hTeam=[];if(s8hKikoTease){try{sc.remove(s8hKikoTease.g)}catch(e){}s8hKikoTease=null}s8hBlobs.forEach(B=>{try{sc.remove(B.g)}catch(e){}});s8hBlobs=[];if(s8hMom){try{sc.remove(s8hMom.g)}catch(e){}s8hMom=null}if(s8hSlam){try{sc.remove(s8hSlam.ring);sc.remove(s8hSlam.ten)}catch(e){}s8hSlam=null}if(s8hG)s8hG.visible=false;['LP','LS','LM'].forEach(k=>{if(s8hL[k])s8hL[k].visible=false});s8hDawn=0}
function s8hBpm(){return 64}
function s8hMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
/* ---------- el capítulo ---------- */
async function gameS8h(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',TX16+2,0,'mk');me.mode='none';pyaw=0;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=70;try{localStorage.setItem('mm_cap',70)}catch(e){}capBtn();s8h=true;s8hGo=false;s8hPh=0;s8hTrail=[];s8hLampT=0;s8hSlamT=0;s8hDawn=0;crouch=false;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-2;s8hPov0=pov;pov=true;try{setFov()}catch(e){}
s8hKiko7=s8hKikoEnd();const gone=s8hKiko7==='gone';
CAP.textContent='Siguiendo el rastro…';await sleep(.05);
if(!s8hG){const B=s8hBuild();s8hG=B.G;const S=s8hL;S.LP=new THREE.PointLight('#fff2d8',.7,10,1.8);sc.add(S.LP);S.LS=new THREE.DirectionalLight('#ffd0a0',0);S.LS.position.set(TX16+200,40,-40);sc.add(S.LS);S.LM=new THREE.PointLight('#8aa0d0',.6,140,1);S.LM.position.set(TX16+40,40,-20);sc.add(S.LM)}
s8hG.visible=true;['LP','LS','LM'].forEach(k=>s8hL[k].visible=true);s8hL.LS.intensity=0;
s8hHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight||o.isDirectionalLight)&&o.visible&&o!==s8hL.LP&&o!==s8hL.LS&&o!==s8hL.LM){let p=o,mine=false;while(p){if(p===s8hG){mine=true;break}p=p.parent}if(!mine){o.visible=false;s8hHid.push(o)}}});
try{if(!s7cTr.grn||!s7cTr.lms)s7cLd=false;s7cLoadTr()}catch(e){}
const mkF=(col,x,z,cute)=>{mkCuteF=cute;let c;try{c=mkChar(col,TX16+x,z,'mk')}finally{mkCuteF=null}chars=chars.filter(q=>q!==c);c.x=c.lx=TX16+x;c.z=c.lz=z;c.mode='none';return c};
const ni=mkF('#7a6a8a',0,-1.2,false),lu=mkF('#9a8a6a',0,1.2,false);try{const hm=new THREE.Mesh(new THREE.SphereGeometry(.34,12,8,0,6.3,0,1.5),s8cMat('#e8c33a'));hm.position.set(0,.18,0);lu.hdG.add(hm)}catch(e){}s8hTeam=[ni,lu];
let ki=null;if(!gone){ki=mkF('#ff7eb6',-1,0,true);try{s8cKikoPin(ki)}catch(e){}s8hTeam.push(ki)}
s8hTeam.forEach(c=>{c.yaw=c.tyaw=0});s8hBlobs=[];
me.x=me.lx=TX16+2;me.z=me.lz=0;pyaw=0;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🐒 TEMPORADA 8 · CAPÍTULO 8';await sleep(2.2);CAP.textContent='LO GIGANTE DEL NORTE';await sleep(2.4);CAP.className='';CAP.textContent='';
cineCam=dt=>{handsG.visible=false;V1.set(TX16-1,2.2,2.6);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX16+8,.6,0)};skipOn();await fadeTo(0,1.2);
const K7={yes:'🐒💗 Kiko: «Yo voy junto a ti, ¿eh?» 💗 · 🐒 Nico: «Uy, qué tiernos…»',friend:'🐒💗 Kiko: «¡Equipo de mejores amigos, a la carga!» · 🐒 Lucho: «Ajá.»',no:'🐒💗 Kiko: «…» (Kiko todavía no te habla.)',hate:'🐒💗 Kiko: «Voy porque Nico me obligó. No por ti.»',gone:'🐒 Lucho: «…Sin Kiko. Bueno. Nadie diga nada.»'};
if(!await s8cLines(['En la mañana, Nico encontró el rastro: gotas negras… que iban hacia el norte.','🐒 Nico: «Todas van al mismo lugar. A la vieja presa.»',K7[s8hKiko7]||K7.friend,'Ya estaba oscureciendo otra vez cuando entraron al bosque…'],3.2)){skipOff();return}skipOff();cineCam=null;
s8hPh=1;s8hGo=true;obj('🖤 Sigue el rastro de sangre negra hacia el norte');
// emboscada de gotas en el camino
await until(()=>over||me.x-TX16>22);if(over)return;
[[30,-2],[31,2],[34,0],[20,-2]].forEach(p=>{const B=mkBlob(1);sc.add(B.g);B.x=TX16+p[0];B.z=p[1];B.stun=T+1.6;B.hp=2;B.atkCd=0;s8hBlobs.push(B);for(let i=0;i<10;i++)s8cSpark(B.x,.6,B.z,'#101010')});shake=.6;try{s7cPlay('grn')}catch(e){}
s8cSay('🐒 Lucho: «¡Emboscada! ¡Uso mi lámpara, tú pégales!» 🔦',3);obj('🖤 ¡Gotas negras! Usa la 🔦 luz y golpéalas');
await until(()=>over||s8hBlobs.every(b=>b.dead));if(over)return;try{s7cStop()}catch(e){}
obj('🖤 Sigue el rastro hasta la presa');s8cSay('🐒 Nico: «Ya casi… la presa está al final del camino.»',2.6);
await until(()=>over||me.x-TX16>64);if(over)return;
/* la presa: aparece la Madre */
s8hGo=false;s8hPh=2;const M=mkMadre();s8hMom=M;sc.add(M.g);M.x=TX16+96;M.z=-6;M.fy=-30;M.g.scale.setScalar(13);M.stun=0;
me.x=TX16+67.6;me.z=1.5;pyaw=0;s8hTeam.forEach((c,i)=>{c.x=me.x-1.5-i*.8;c.z=me.z+(i-1)*1.2;c.yaw=c.tyaw=0});
cineCam=dt=>{handsG.visible=false;V1.set(TX16+66,3,5);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(M.x,M.fy+10,M.z)};skipOn();
await s8cLines(['El embalse de la presa no tenía agua… estaba lleno de SANGRE NEGRA.','Entonces la superficie empezó a burbujear…'],3);if(over)return;
tone(40,25,3,'sawtooth',.09);const r0=T;await until(()=>{const a=Math.min(1,(T-r0)/4);M.fy=-30+a*24;shake=.6*a;return a>=1||over});if(over)return;try{growl()}catch(e){}
CAP.className='furia';CAP.textContent='🖤 LA MADRE DE LA SANGRE NEGRA';shake=1.6;await sleep(2.6);CAP.className='';if(over)return;
await s8cLines(['🐒 Lucho: «¡Es del tamaño de un EDIFICIO! ¡Tiene todas las caras de las copias!»','🐒 Nico: «¡No hay forma de ganarle! ¡Crucen la presa, la salida está del otro lado!»',gone?'🐒 Lucho: «¡CORRAN!»':'🐒💗 Kiko: «¡CORRAN, CORRAN, CORRAN!»'],3);skipOff();if(over)return;
/* huir por la cortina de la presa */
cineCam=null;s8hPh=4;s8hGo=true;s8hSlamT=T+1.5;try{s7cPlay('lms')}catch(e){}obj('🏃 ¡Cruza la presa! Esquiva los tentáculos (los círculos rojos)');s8cSay('⚠ ¡Cuidado con los círculos rojos: ahí va a pegar un tentáculo!',3);
let midDone=false;await until(()=>{if(!midDone&&me.z<-30){midDone=true;for(let i=0;i<2;i++){const B=mkBlob(.8);sc.add(B.g);B.x=TX16+69;B.z=me.z-6-i*3;B.stun=T+1;B.hp=2;B.atkCd=0;s8hBlobs.push(B)}s8cSay('🐒 Lucho: «¡Le salen gotas de la boca! ¡Pásenles por un lado o péguenles!»',3)}return over||s8hPh===5});if(over)return;try{s7cStop()}catch(e){}
/* el amanecer */
s8hGo=false;if(s8hSlam){try{sc.remove(s8hSlam.ring);sc.remove(s8hSlam.ten)}catch(e){}s8hSlam=null}s8hBlobs.forEach(b=>{b.dead=true;b.g.visible=false});
me.x=TX16+69;me.z=-64;s8hTeam.forEach((c,i)=>{c.x=me.x-1.2+i*1.2;c.z=me.z-1.4;c.yaw=c.tyaw=0});
cineCam=dt=>{handsG.visible=false;V1.set(TX16+67,4,-60);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX16+120,6,-40)};skipOn();
await s8cLines(['La Madre levantó todos sus tentáculos para aplastarlos de un solo golpe…'],2.6);if(over)return;
const d0=T;await until(()=>{s8hDawn=Math.min(1,(T-d0)/4);return s8hDawn>=1||over});if(over)return;
CAP.className='furia';CAP.textContent='🌅 …y salió el SOL.';await sleep(2);CAP.className='';if(over)return;
tone(900,80,2.4,'sawtooth',.08);noise(1.2,.5,1500);shake=1.6;M.sink=true;const s0=T;await until(()=>{const a=Math.min(1,(T-s0)/3.4);M.fy=-6-a*30;if(Math.random()<.4)s8cSpark(M.x+(Math.random()-.5)*20,M.fy+20,M.z+(Math.random()-.5)*20,'#ffb060');return a>=1||over});if(over)return;M.g.visible=false;
await s8cLines(['La Madre gritó como si la luz la quemara… y se hundió en el embalse negro.','🐒 Lucho: «¡LE TEME AL SOL! ¡Por eso se esconde de día!»'],3);if(over)return;
// Kiko (el malo) los mira desde la torre
if(gone){const kt=mkF('#ff7eb6',74,-67,true);s8hKikoTease=kt;kt.fy=12.4;try{bodyBlood(kt,8,'#050505')}catch(e){}kt.yaw=kt.tyaw=Math.PI;try{pose(kt,.016)}catch(e){}kt.g.position.y=12.4;
 cineCam=dt=>{handsG.visible=false;V1.set(TX16+70,3,-62);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(TX16+74,12.8,-67)};
 await s8cLines(['Arriba de la torre había alguien mirando. Rosa… y lleno de sangre negra.','🐒💗 Kiko: «…Ya la conocieron. Es preciosa, ¿verdad?»','Y se tiró del otro lado de la torre, hacia el embalse negro.'],3.2);if(over)return;kt.g.visible=false}
// el diario del Doctor en la caseta
cineCam=dt=>{handsG.visible=false;V1.set(TX16+67.5,2,-66);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(TX16+69,1.2,-68.6)};
await s8cLines(['En la caseta de la presa, Nico encontró una libreta vieja y polvosa.','📓 «Diario del Dr. Mandril — Yo no inventé la sangre negra. La ENCONTRÉ.»','📓 «Está en una cueva, debajo de mi laboratorio. Ahí late su CORAZÓN.»','🐒 Nico: «…Si destruimos ese corazón, se acaba todo.»'],3.3);skipOff();if(over)return;
unlock('s8_8');await fadeTo(1,1);cineCam=null;s8hClean();await fadeTo(0,.3);
showMenu('🐒 TEMPORADA 8 · CAPÍTULO 8','LO GIGANTE DEL NORTE\nSiguieron el rastro de sangre negra hasta una vieja presa… llena de sangre negra.\nDe ahí salió LA MADRE: un monstruo del tamaño de un edificio, con todas las caras de las copias.\nCruzaron la presa esquivando sus tentáculos, y al amanecer descubrieron que LE TEME AL SOL.'+(gone?'\nY desde la torre, Kiko los miraba… del lado de la Madre.':'')+'\nEn la caseta, el diario del Dr. Mandril: la sangre negra tiene un CORAZÓN, en una cueva bajo el laboratorio.\nContinuará: Temporada 8 · Capítulo 9.','Jugar otra vez',null)}
