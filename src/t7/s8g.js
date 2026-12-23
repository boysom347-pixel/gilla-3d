/* ---------- TEMPORADA 8 · capítulo 6: LO QUE SALIÓ DEL CHARCO ---------- */
// Pasa en el mismo laboratorio del cap. 5 (usa s8eBuild / s8eOK / s8eNext). chapPick 68.
var s8g=false,s8gGo=false,s8gPh=0,s8gMon=null,s8gTeam=[],s8gTrail=[],s8gTrT=0,s8gDoorA=false,s8gDoorB=false,s8gHack=null,s8gLampT=0,s8gHid=[],s8gPov0=true,s8gL={},s8gDoors=null,s8gFall=0,s8gFx=[];
function s8gOK(x,z){const lx=x-TX14;if(typeof modFly!=='undefined'&&modFly)return lx>-12&&lx<64&&z>-12&&z<51;
if(s8gDoorB&&lx>-9&&lx<.6&&Math.abs(z)<1.3)return true;
if(!s8gDoorA&&lx>48&&lx<52&&z>9.4&&z<11.2)return false;
if(!s8gDoorB&&lx<.6)return false;
const sv=s8ePh;s8ePh=0;const r=s8eOK(x,z);s8ePh=sv;return r}
/* ---------- 🖤 EL CHARCO (la sangre negra con forma) ---------- */
function mkCharco(){const B=mkBlob(1);const g=B.g;const BK=new THREE.MeshStandardMaterial({color:'#050507',roughness:.06,metalness:.4}),GR=s8cMat('#8a8e94',{roughness:.6}),WH=new THREE.MeshBasicMaterial({color:'#f4f4f4'}),RD=new THREE.MeshBasicMaterial({color:'#ff2030'});
// caras de las copias saliendo de la sangre negra
const faces=[];for(let i=0;i<5;i++){const a=1.2+i*.9,y=(i%2?.25:-.1);const f=new THREE.Group();f.position.set(Math.cos(a)*.6,y,Math.sin(a)*.6);f.rotation.y=-a;B.body.add(f);s8cSph(f,.17,GR,0,0,0,.45,1,1);[-1,1].forEach(k=>s8cSph(f,.04,new THREE.MeshBasicMaterial({color:'#050505'}),.07,.04,k*.06));const m=s8cSph(f,.04,new THREE.MeshBasicMaterial({color:'#200006'}),.07,-.07,0,.5,1,1.6);faces.push({f,m,ph:i})}
// muchos ojos
for(let i=0;i<10;i++){const a=Math.random()*6.283,u=Math.random()*.9-.2;const r=.66;s8cSph(B.body,.05+Math.random()*.04,WH,Math.cos(a)*r*Math.sqrt(1-u*u),u*.6,Math.sin(a)*r*Math.sqrt(1-u*u));}
// tentáculos largos
const tents=[];for(let i=0;i<6;i++){const a=i/6*6.283;const t=new THREE.Group();t.position.set(Math.cos(a)*.5,-.35,Math.sin(a)*.5);B.body.add(t);let p=t;const segs=[];for(let j=0;j<6;j++){const s=new THREE.Group();s.position.set(j?.16:0,0,0);p.add(s);s8cSph(s,.09-j*.012,BK,.08,0,0,1.4,1,1);segs.push(s);p=s}t.rotation.y=-a;tents.push({t,segs,ph:i})}
// corona de picos
for(let i=0;i<8;i++){const a=i/8*6.283;const c=new THREE.Mesh(new THREE.ConeGeometry(.07,.38,6),BK);c.position.set(Math.cos(a)*.38,.48,Math.sin(a)*.38);c.rotation.set(Math.sin(a)*.5,0,-Math.cos(a)*.5);B.body.add(c)}
B.faces=faces;B.tents=tents;B.hp=99;return B}
function s8gMonPose(M,dt,mv){s8fBlobPose(M,dt,mv);M.faces.forEach(q=>{q.m.scale.y=1+Math.max(0,Math.sin(T*4+q.ph))*.8;q.f.position.y+=Math.sin(T*2+q.ph)*.002});M.tents.forEach(q=>q.segs.forEach((s,j)=>{s.rotation.z=Math.sin(T*3+q.ph+j*.6)*.35;s.rotation.y=Math.cos(T*2.4+q.ph+j*.5)*.3}))}
/* ---------- puertas ---------- */
function s8gBuildDoors(){const G=new THREE.Group();G.position.x=TX14;sc.add(G);const MET=s8cMat('#6a7078',{metalness:.7,roughness:.35}),YL=s8cMat('#e0b020');
const mkD=(x,z,rot)=>{const d=new THREE.Group();d.position.set(x,0,z);d.rotation.y=rot;G.add(d);const L=new THREE.Group(),R=new THREE.Group();d.add(L);d.add(R);[L,R].forEach((p,i)=>{s8cBox(p,1.65,3.4,.22,MET,(i?.82:-.82),1.7,0);for(let k=0;k<4;k++)s8cBox(p,.25,.12,.24,YL,(i?.4:-.4)+(i?.32:-.32)*k*.4,.4+k*.8,0)});const lt=s8cSph(d,.12,new THREE.MeshBasicMaterial({color:'#ff2020'}),2,2.6,.2);const pn=s8cBox(d,.4,.6,.15,s8cMat('#222'),2.1,1.4,.2);return{d,L,R,lt,open:0}};
const A=mkD(50,10.3,0),B=mkD(0.15,0,Math.PI/2);
// pared de la entrada con hueco para la salida, y el bosque de afuera
const WL=s8cMat('#b8c0c4');[[-3.3,3.4],[3.3,3.4]].forEach(([z,w])=>s8cBox(G,.25,5,w,WL,0,2.5,z));s8cBox(G,.25,1.6,3.2,WL,0,4.2,0);
const gr=new THREE.Mesh(new THREE.PlaneGeometry(40,40),s8cMat('#22301c',{roughness:1}));gr.rotation.x=-Math.PI/2;gr.position.set(-20,.005,0);G.add(gr);
for(let i=0;i<40;i++){const x=-4-Math.random()*34,z=(Math.random()-.5)*36;if(Math.abs(z)<2.5&&x>-14)continue;const s2=.8+Math.random()*.6;s8cCyl(G,.18*s2,.26*s2,3*s2,s8cMat('#3a2a1c'),x,1.5*s2,z,7);const c=new THREE.Mesh(new THREE.ConeGeometry(1.4*s2,3*s2,8),s8cMat('#1e3a22'));c.position.set(x,3.6*s2,z);G.add(c)}
return{G,A,B}}
function s8gWall(hide){try{if(!s8gWall.m){s8eG.children.forEach(m=>{if(m.isMesh&&m.geometry&&m.geometry.parameters&&Math.abs(m.position.x)<.01&&Math.abs(m.position.z)<.01&&Math.abs(m.geometry.parameters.width-10)<.01)s8gWall.m=m})}if(s8gWall.m)s8gWall.m.visible=!hide}catch(e){}}
/* ---------- golpes y acción ---------- */
function s8gPunch(){if(!s8g||!s8gGo||!me)return 0;const M=s8gMon;if(M&&M.g.visible&&Math.hypot(M.x-me.x,M.z-me.z)<2.6){M.stun=Math.max(M.stun,T+.35);blood(M.x,1.2,M.z,10,'#070707',.08,1.5);try{thud()}catch(e){}toast('👊 ¡No le hace casi nada! Usa la 🔦 luz de Lucho',1.2);return 1}return 0}
function s8gActLabel(){if(s8gPh>=2&&s8gPh<5&&T>s8gLampT)return'🔦 ¡Luz de Lucho!';if(s8gPh>=2&&s8gPh<5)return'🔦 Recargando… '+Math.ceil(s8gLampT-T)+'s';return''}
function s8gAct(){if(!(s8gPh>=2&&s8gPh<5)||T<s8gLampT)return;s8gLampT=T+6;const M=s8gMon;flash=.7;tone(1800,600,.4,'square',.06);noise(.2,.2,8000);const S=s8gL;if(S.LL){S.LL.intensity=6;S.LLT=T+.5}
if(M&&Math.hypot(M.x-me.x,M.z-me.z)<11){M.stun=T+2.8;const dx=M.x-me.x,dz=M.z-me.z,l=Math.hypot(dx,dz)||1;for(let i=0;i<10;i++){const nx=M.x+dx/l*.4,nz=M.z+dz/l*.4;if(s8eOK(nx,nz)){M.x=nx;M.z=nz}}shake=.6;toast('🔦 ¡AAAAGH! ¡La luz lo quemó! Se quedó atontado',1.6);for(let i=0;i<20;i++)s8cSpark(M.x,1.3,M.z,'#fff6c0')}else toast('🔦 ¡Está muy lejos! Espera a que se acerque',1.3)}
/* ---------- update ---------- */
function s8gUpd(dt){if(!s8g||!me||!s8eG)return;sc.fog.color.set('#0a0406');sc.background.set('#050203');sc.fog.near=6;sc.fog.far=34;amb.intensity=.22;try{moon.visible=false}catch(e){}pov=true;
const S=s8gL;if(S.LP){S.LP.position.set(me.x+Math.cos(pyaw)*.5,2.2,me.z-Math.sin(pyaw)*.5)}if(S.LA)S.LA.intensity=Math.sin(T*6)>0?1.3:.2;if(S.LL){if(S.LLT&&T>S.LLT){S.LL.intensity=0;S.LLT=0}S.LL.position.set(me.x,2.4,me.z)}
// puertas que se abren
const D=s8gDoors;if(D)[['A',s8gDoorA],['B',s8gDoorB]].forEach(([k,o])=>{const d=D[k];d.open+=((o?1:0)-d.open)*Math.min(1,dt*2);d.L.position.x=-d.open*1.6;d.R.position.x=d.open*1.6;d.lt.material.color.set(o?'#30ff60':'#ff2020')});
// efectos
for(let i=s8gFx.length-1;i>=0;i--){const f=s8gFx[i];f.vy-=9.8*dt;f.m.position.y+=f.vy*dt;f.m.rotation.x+=dt*4;if(f.m.position.y<.15){f.m.position.y=.15;if(!f.hit){f.hit=1;try{crash()}catch(e){}if(Math.hypot(f.m.position.x-me.x,f.m.position.z-me.z)<1.2&&inv<=0)ch5Hurt('Te cayó un pedazo del techo.')}}if(T>f.t){sc.remove(f.m);s8gFx.splice(i,1)}}
// el equipo te sigue por tu camino
if(T>s8gTrT){s8gTrT=T+.2;const L=s8gTrail[s8gTrail.length-1];if(!L||Math.hypot(L[0]-me.x,L[1]-me.z)>.5)s8gTrail.push([me.x,me.z]);if(s8gTrail.length>90)s8gTrail.shift()}
s8gTeam.forEach((c,i)=>{if(!c.g.visible)return;if(c.hackAt){const ex=c.hackAt[0]-c.x,ez=c.hackAt[1]-c.z,ed=Math.hypot(ex,ez);if(ed>.3){const sp=Math.min(ed,5*dt);c.x+=ex/ed*sp;c.z+=ez/ed*sp;c.walking=true;c.yaw=c.tyaw=Math.atan2(-ez,ex)}else{c.walking=false;c.yaw=c.tyaw=c.hackYaw||0}}
 else if(!cineCam&&s8gGo){const want=2+i*1.4;const d=Math.hypot(me.x-c.x,me.z-c.z);const idx=Math.max(0,s8gTrail.length-1-(4+i*3));const p=s8gTrail[idx]||[me.x,me.z];const ex=p[0]-c.x,ez=p[1]-c.z,ed=Math.hypot(ex,ez);if(d>want&&ed>.3){const sp=Math.min(ed,(d>7?5.6:4.6)*dt);c.x+=ex/ed*sp;c.z+=ez/ed*sp;c.walking=true;c.yaw=c.tyaw=Math.atan2(-ez,ex)}else c.walking=false;if(d>22){c.x=me.x-Math.cos(pyaw)*want;c.z=me.z+Math.sin(pyaw)*want}}
 else c.walking=false;try{pose(c,dt)}catch(e){}});
const M=s8gMon;if(M&&M.g.visible){let mv=false;if(s8gGo&&!cineCam&&!over&&s8gPh>=2&&s8gPh<5&&T>M.stun){const[tx,tz]=s8eNext(M.x,M.z,me.x,me.z);const dx=tx-M.x,dz=tz-M.z,d=Math.hypot(dx,dz),pd=Math.hypot(me.x-M.x,me.z-M.z);M.yaw=Math.atan2(-dz,dx);
 const sp=(M.spd||3.2)*(pd>14?1.35:1)*dt;if(d>.5){const ox=M.x,oz=M.z;if(s8gOK(M.x+dx/d*sp,M.z)||s8eOK(M.x+dx/d*sp,M.z))M.x+=dx/d*sp;if(s8gOK(M.x,M.z+dz/d*sp)||s8eOK(M.x,M.z+dz/d*sp))M.z+=dz/d*sp;mv=Math.hypot(M.x-ox,M.z-oz)>.001}
 if(pd<1.8&&inv<=0){if(typeof dodgeT!=='undefined'&&T<dodgeT){}else if(blk8()){M.stun=T+1}else{ch5Hurt('El Charco te tragó.');M.stun=T+1.6}}}
 s8gMonPose(M,dt,mv)}
if(!s8gGo||cineCam||over)return;
// pedazos del techo cayendo
if(s8gPh>=2&&s8gPh<5&&T>s8gFall){s8gFall=T+2.2+Math.random()*2.5;const a=Math.random()*6.283,r=2+Math.random()*3;const x=me.x+Math.cos(pyaw)*4+Math.cos(a)*r*.4,z=me.z-Math.sin(pyaw)*4+Math.sin(a)*r*.4;if(s8eOK(x,z)){const m=new THREE.Mesh(new THREE.BoxGeometry(.5+Math.random()*.6,.3,.5+Math.random()*.6),s8cMat('#5a6068'));m.position.set(x,4.6,z);sc.add(m);s8gFx.push({m,vy:0,t:T+6});toast('⚠ ¡Se está cayendo el techo!',.8);shake=.3}}
// Nico abre la puerta A
if(s8gPh===2&&s8eRoomOf(me.x,me.z)===3&&me.z<16&&!s8gHack){const N=s8gTeam[0];N.hackAt=[TX14+51.2,11.4];N.hackYaw=-Math.PI/2;s8gHack={door:'A',end:T+7};s8cSay('🐒 Nico: «¡Esta puerta está cerrada! Dame 7 segundos… ¡no dejen que se acerque!»',3.2);obj('⏳ Nico abre la puerta… ¡usa la 🔦 luz de Lucho si se acerca el Charco!')}
if(s8gHack&&s8gHack.door==='A'&&T>s8gHack.end&&s8gPh===2){s8gDoorA=true;s8gHack=null;s8gTeam[0].hackAt=null;tone(400,900,.5,'square',.05);s8cSay('🐒 Nico: «¡LISTO! ¡Corran!»',2);obj('🏃 ¡Corre a la salida del laboratorio! (al fondo, por la sala de copias y el pasillo)');s8gPh=3}
if(s8gPh===3&&s8eRoomOf(me.x,me.z)===0&&!s8gHack){const N=s8gTeam[0];N.hackAt=[TX14+1.2,-2.4];N.hackYaw=Math.PI;s8gHack={door:'B',end:T+10};s8gPh=4;s8cSay('🐒 Nico: «¡La salida también está cerrada! ¡10 segundos!» · 🐒 Lucho: «¡Ya viene! ¡Aguanten!»',3.4);obj('⏳ Nico abre la salida… ¡aguanta 10 segundos!')}
if(s8gHack&&s8gHack.door==='B'&&T>s8gHack.end&&s8gPh===4){s8gDoorB=true;s8gHack=null;s8gTeam[0].hackAt=null;tone(400,900,.5,'square',.05);s8cSay('🐒 Nico: «¡ABIERTA! ¡SALGAN!»',2);obj('🏃 ¡SAL DEL LABORATORIO!');s8gPh=45}
if(s8gPh===45&&me.x-TX14<-3)s8gPh=5}
function s8gHud(){let t='';if(s8gHack)t+='  🔓 '+Math.max(0,Math.ceil(s8gHack.end-T))+'s';if(s8gPh>=2&&s8gPh<5)t+=T>s8gLampT?'  🔦 lista':'  🔦 '+Math.ceil(s8gLampT-T)+'s';return t}
/* ---------- limpiar ---------- */
function s8gClean(){s8g=false;s8gGo=false;try{s7cStop()}catch(e){}s8gHid.forEach(o=>o.visible=true);s8gHid=[];try{pov=s8gPov0}catch(e){}s8gTeam.forEach(c=>{try{sc.remove(c.g)}catch(e){}});s8gTeam=[];if(s8gMon){try{sc.remove(s8gMon.g)}catch(e){}s8gMon=null}s8gFx.forEach(f=>{try{sc.remove(f.m)}catch(e){}});s8gFx=[];if(s8eG)s8eG.visible=false;if(s8gDoors)s8gDoors.G.visible=false;s8gWall(false);if(s8gL.LP)s8gL.LP.visible=false;if(s8gL.LL)s8gL.LL.visible=false}
function s8gBpm(){return 64}
function s8gMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
/* ---------- el capítulo ---------- */
async function gameS8g(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',TX14+50,40,'mk');me.mode='none';pyaw=Math.PI/2;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=68;try{localStorage.setItem('mm_cap',68)}catch(e){}capBtn();s8g=true;s8gGo=false;s8gPh=0;s8gDoorA=false;s8gDoorB=false;s8gHack=null;s8gLampT=0;s8gTrail=[];s8gFall=0;crouch=false;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-2;s8gPov0=pov;pov=true;try{setFov()}catch(e){}
CAP.textContent='Regresando al laboratorio…';await sleep(.05);
// el laboratorio del cap. 5, con las cápsulas ya rotas
if(!s8eG){const B=s8eBuild();s8eG=B.G;s8eTubes=B.tubes;s8eTanks=B.tanks;s8eRing=B.ring;s8ePods=B.pods}
s8eG.visible=true;s8ePh=0;s8eTanks.forEach((t,i)=>{const br=i%3===0||i===4;t.broken=br;t.gl.visible=!br;t.lq.visible=!br;t.sil.visible=!br});s8ePods.forEach(P=>{P.open=true;P.gl.visible=false;P.lq.scale.y=.01;P.lq.position.y=.5});
if(!s8gDoors)s8gDoors=s8gBuildDoors();s8gDoors.G.visible=true;s8gWall(true);s8gDoors.A.open=0;s8gDoors.B.open=0;
const S=s8gL;if(!S.LP){S.LP=new THREE.PointLight('#fff2d8',.55,8,1.8);sc.add(S.LP);S.LA=new THREE.PointLight('#ff2020',1.2,40,1.4);S.LA.position.set(TX14+30,4.5,10);sc.add(S.LA);S.LL=new THREE.PointLight('#fff6c0',0,16,1.4);sc.add(S.LL)}S.LP.visible=true;S.LA.visible=true;S.LL.visible=true;S.LL.intensity=0;
s8gHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight)&&o.visible&&o!==S.LP&&o!==S.LA&&o!==S.LL){let p=o,mine=false;while(p){if(p===s8eG){mine=true;break}p=p.parent}if(!mine){o.visible=false;s8gHid.push(o)}}});
try{if(!s7cTr.grn)s7cLd=false;s7cLoadTr()}catch(e){}
// el equipo: Nico y Lucho con el modelo serio, Kiko tierno
const mkF=(col,x,z,cute)=>{mkCuteF=cute;let c;try{c=mkChar(col,TX14+x,z,'mk')}finally{mkCuteF=null}chars=chars.filter(q=>q!==c);c.x=c.lx=TX14+x;c.z=c.lz=z;c.mode='none';return c};
const ni=mkF('#7a6a8a',48.4,41.5,false),lu=mkF('#9a8a6a',51.6,41.5,false),ki=mkF('#ff7eb6',50,42.6,true);try{const hm=new THREE.Mesh(new THREE.SphereGeometry(.34,12,8,0,6.3,0,1.5),s8cMat('#e8c33a'));hm.position.set(0,.18,0);lu.hdG.add(hm);const lm=new THREE.Mesh(new THREE.CylinderGeometry(.09,.11,.12,10),new THREE.MeshBasicMaterial({color:'#fff4c0'}));lm.rotation.z=Math.PI/2;lm.position.set(.3,.3,0);lu.hdG.add(lm)}catch(e){}try{s8cKikoPin(ki)}catch(e){}
s8gTeam=[ni,lu,ki];s8gTeam.forEach(c=>{c.yaw=c.tyaw=-Math.PI/2});
// el charco
s8gMon=mkCharco();sc.add(s8gMon.g);s8gMon.x=TX14+50;s8gMon.z=36;s8gMon.yaw=Math.PI/2;s8gMon.stun=0;s8gMon.spd=3.2;s8gMon.g.scale.setScalar(.05);
me.x=me.lx=TX14+50;me.z=me.lz=40.5;pyaw=-Math.PI/2;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🐒 TEMPORADA 8 · CAPÍTULO 6';await sleep(2.2);CAP.textContent='LO QUE SALIÓ DEL CHARCO';await sleep(2.4);CAP.className='';CAP.textContent='';
const M=s8gMon;cineCam=dt=>{handsG.visible=false;V1.set(TX14+50,2.4,43.5);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(M.x,1,M.z)};skipOn();await fadeTo(0,1.2);
if(!await s8cLines(['Acababas de liberar a los verdaderos Nico, Lucho y Kiko…','…pero en el charco negro de tu copia, algo se seguía moviendo.','«blob… blob… BLOB…»'],3)){skipOff();return}skipOff();
// el charco crece
tone(60,30,2,'sawtooth',.08);const g0=T;await until(()=>{const a=Math.min(1,(T-g0)/2.4);M.g.scale.setScalar(.05+a*2.35);shake=.3;s8gMonPose(M,1/60,false);return a>=1||over});if(over)return;
CAP.className='furia';CAP.textContent='🖤 ¡EL CHARCO!';shake=1.2;try{growl()}catch(e){}await sleep(2);CAP.className='';if(over)return;skipOn();
await s8cLines(['🐒 Lucho: «¡Se juntó TODA la sangre negra! ¡Tiene las caras de las copias!»','🐒 Lucho: «¡Mi lámpara! ¡A la sangre negra NO le gusta la luz!» 🔦','🐒 Nico: «¡La salida está del otro lado! ¡Yo abro las puertas!» · 🐒💗 Kiko: «¡CORRAN!»'],3);skipOff();if(over)return;
cineCam=null;M.stun=T+2.5;s8gPh=2;s8gGo=true;s8gLampT=0;try{s7cPlay('grn')}catch(e){}obj('🏃 ¡Escapa del Charco! Ve al pasillo del sur · 🔦 usa la luz de Lucho (botón de acción)');s8cSay('🔦 ¡Toca el botón de acción para usar la luz de Lucho cuando se acerque!',3.2);
await until(()=>over||s8gPh===5);if(over)return;try{s7cStop()}catch(e){}
/* afuera: el charco se divide en gotas y se va al bosque */
s8gGo=false;const ox=TX14-6;me.x=ox;me.z=0;s8gTeam.forEach((c,i)=>{c.hackAt=null;c.x=ox-1.5-i*.9;c.z=-1.5+i*1.5;c.yaw=c.tyaw=0});M.x=TX14+.5;M.z=0;M.yaw=Math.PI;M.stun=T+99;
s8eG.visible=true;sc.fog.near=4;cineCam=dt=>{handsG.visible=false;V1.set(ox-4,2.6,4);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(TX14,1.4,0)};skipOn();
crash();shake=1.4;CAP.className='furia';CAP.textContent='💥 ¡El Charco rompió la puerta!';await sleep(1.8);CAP.className='';if(over)return;
const drops=[];for(let i=0;i<16;i++){const b=mkBlob(.32);sc.add(b.g);const a=Math.random()*6.283;b.x=M.x;b.z=M.z;b.vx=-3-Math.random()*4;b.vz=(Math.random()-.5)*8;drops.push(b)}
M.g.visible=false;blackStain(M.x,M.z,2.2);tone(300,60,1.2,'sawtooth',.07);const d0=T;await until(()=>{const dt=1/60;drops.forEach(b=>{b.x+=b.vx*dt;b.z+=b.vz*dt;b.yaw=Math.atan2(-b.vz,b.vx);s8fBlobPose(b,dt,true)});return T-d0>3||over});drops.forEach(b=>{try{sc.remove(b.g)}catch(e){}});if(over)return;
await s8cLines(['El Charco se reventó en muchas gotas negras… que se fueron arrastrando hacia el bosque.','🐒 Nico: «Se dividió… No se murió. Se escondió.»','🐒 Lucho: «Vámonos lejos de aquí. Acampamos en el bosque y mañana lo buscamos.»','🐒💗 Kiko: «…Y yo me voy contigo. Digo, con ustedes.» · 🐒 Lucho: «Ajá, claro.»'],3.2);skipOff();if(over)return;
unlock('s8_6');await fadeTo(1,1);cineCam=null;s8gClean();await fadeTo(0,.3);
showMenu('🐒 TEMPORADA 8 · CAPÍTULO 6','LO QUE SALIÓ DEL CHARCO\nToda la sangre negra del laboratorio se juntó en el charco de tu copia y formó un monstruo: EL CHARCO, con las caras de las copias.\nLucho descubrió que a la sangre negra no le gusta la luz, y Nico abrió las puertas mientras tú aguantabas.\nEscaparon los cuatro… y el Charco se reventó en muchas gotas negras que se fueron al bosque.\nContinuará: Temporada 8 · Capítulo 7.','Jugar otra vez',null)}
