/* ---------- TEMPORADA 8 · capítulo 5: LOS VERDADEROS (el laboratorio del Dr. Mandril) ---------- */
var TX14=38000,s8eTanks=[],s8eTubes=[],s8eRing=null,s8eL={},s8eFreeT=0,s8e=false,s8eGo=false,s8eG=null,s8eHid=[],s8ePh=0,s8eCoco=null,s8eTrail=[],s8eTrT=0,s8eCopies=[],s8eBoss=null,s8ePods=[],s8ePov0=true,s8eLights=[],s8eMemG=null,s8eMemObjs=[],s8eVig=null,s8eTerm=null,s8eFlick=0,s8eReal=[],s8eFreed=0;
const S8E_ROOM=[[0,14,-5,5],[14,39,-1.6,1.6],[39,61,-10,10],[48.4,51.6,10,29],[38,62,29,49]];
const S8E_R=[[0,14,-5,5],[13,40,-1.6,1.6],[39,61,-10,10],[48.4,51.6,9,30],[38,62,29,49]];
const S8E_DOOR={'0-1':[14,0],'1-2':[39,0],'2-3':[50,10],'3-4':[50,29]};
const S8E_ADJ=[[1],[0,2],[1,3],[2,4],[3]];
function s8eOK(x,z){const lx=x-TX14,m=.35;if(typeof modFly!=='undefined'&&modFly)return lx>-2&&lx<64&&z>-12&&z<51;
if(s8ePh>=4&&s8ePh<9&&lx>48&&lx<52&&z<30.2&&z>28)return false;
if(s8eG){for(const t of s8eTanks){if(!t.broken&&Math.abs(x-t.x)<1.2&&Math.abs(z-t.z)<1.2&&Math.hypot(x-t.x,z-t.z)<1.15)return false}for(const P of s8ePods){if(!P.open&&Math.hypot(x-P.x,z-P.z)<1.45)return false}}
for(const r of S8E_R)if(lx>r[0]+m&&lx<r[1]-m&&z>r[2]+m&&z<r[3]-m)return true;return false}
function s8eRoomOf(x,z){const lx=x-TX14;for(let i=0;i<S8E_ROOM.length;i++){const r=S8E_ROOM[i];if(lx>=r[0]&&lx<=r[1]&&z>=r[2]&&z<=r[3])return i}return -1}
function s8eNext(fx,fz,tx,tz){const a=s8eRoomOf(fx,fz),b=s8eRoomOf(tx,tz);if(a<0||b<0||a===b)return[tx,tz];const prev=[-1,-1,-1,-1,-1];prev[a]=a;const q=[a];while(q.length){const u=q.shift();S8E_ADJ[u].forEach(v=>{if(prev[v]<0){prev[v]=u;q.push(v)}})}let n=b;while(prev[n]!==a&&n!==a&&prev[n]>=0)n=prev[n];const D=S8E_DOOR[Math.min(a,n)+'-'+Math.max(a,n)];if(!D)return[tx,tz];let px=TX14+D[0],pz=D[1];if(Math.hypot(fx-px,fz-pz)<.9){const r=S8E_ROOM[n];const cx=TX14+(r[0]+r[1])/2,cz=(r[2]+r[3])/2,dx=cx-px,dz=cz-pz,l=Math.hypot(dx,dz)||1;px+=dx/l*2;pz+=dz/l*2}return[px,pz]}
function s8eMove(c,dx,dz){if(s8eOK(c.x+dx,c.z))c.x+=dx;if(s8eOK(c.x,c.z+dz))c.z+=dz}
/* ---------- el laboratorio ---------- */
function s8eBuild(){const G=new THREE.Group();G.position.x=TX14;
const tileT=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#4a5058';x.fillRect(0,0,w,h);x.fillStyle='#3a3f46';for(let i=0;i<=4;i++){x.fillRect(i*32-1,0,2,h);x.fillRect(0,i*32-1,w,2)}for(let i=0;i<30;i++){x.fillStyle='rgba(0,0,0,.18)';x.beginPath();x.arc(Math.random()*w,Math.random()*h,2+Math.random()*6,0,6.3);x.fill()}});
const wallT=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#b8c0c4';x.fillRect(0,0,w,h);x.fillStyle='#9aa2a8';x.fillRect(0,h*.62,w,h*.06);x.fillStyle='#2a6a5a';x.fillRect(0,h*.7,w,h*.3);for(let i=0;i<12;i++){x.fillStyle='rgba(20,10,10,.25)';x.fillRect(Math.random()*w,Math.random()*h*.6,2,10+Math.random()*30)}});
const FLm=s8cMat('#4a5058',{map:tileT,roughness:.6}),WLm=s8cMat('#b8c0c4',{map:wallT,roughness:.7}),CEm=s8cMat('#5a6068');
const CH=[5,3.6,5.5,3.6,7];
S8E_ROOM.forEach((r,i)=>{const w=r[1]-r[0],d=r[3]-r[2];const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),FLm.clone());if(f.material.map){f.material.map=tileT.clone();f.material.map.needsUpdate=true;f.material.map.repeat.set(w/3,d/3)}f.rotation.x=-Math.PI/2;f.position.set((r[0]+r[1])/2,.01,(r[2]+r[3])/2);G.add(f);const c=new THREE.Mesh(new THREE.PlaneGeometry(w,d),CEm);c.rotation.x=Math.PI/2;c.position.set(f.position.x,CH[i],f.position.z);G.add(c)});
const wall=(x0,z0,x1,z1,i)=>{const L=Math.hypot(x1-x0,z1-z0);if(L<.05)return;const m=new THREE.Mesh(new THREE.BoxGeometry(L,CH[i],.25),WLm);m.position.set((x0+x1)/2,CH[i]/2,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);G.add(m)};
wall(0,-5,0,5,0);wall(0,-5,14,-5,0);wall(0,5,14,5,0);wall(14,-5,14,-1.6,0);wall(14,1.6,14,5,0);
wall(14,-1.6,39,-1.6,1);wall(14,1.6,39,1.6,1);
wall(39,-10,39,-1.6,2);wall(39,1.6,39,10,2);wall(61,-10,61,10,2);wall(39,-10,61,-10,2);wall(39,10,48.4,10,2);wall(51.6,10,61,10,2);
wall(48.4,10,48.4,29,3);wall(51.6,10,51.6,29,3);
wall(38,29,48.4,29,4);wall(51.6,29,62,29,4);wall(38,49,62,49,4);wall(38,29,38,49,4);wall(62,29,62,49,4);
const MET=s8cMat('#8a9098',{metalness:.7,roughness:.35}),DARK=s8cMat('#2a2d33',{metalness:.5}),BLK=new THREE.MeshStandardMaterial({color:'#050507',roughness:.1,metalness:.3,transparent:true,opacity:.92});
// letrero de entrada con el mandril
const sg=s8cTex(512,128,(x,w,h)=>{x.fillStyle='#1a0e0e';x.fillRect(0,0,w,h);x.strokeStyle='#c03030';x.lineWidth=6;x.strokeRect(4,4,w-8,h-8);x.fillStyle='#e04040';x.font='bold 44px sans-serif';x.textAlign='center';x.fillText('LABORATORIO',w/2,52);x.fillStyle='#ffd060';x.font='bold 34px sans-serif';x.fillText('☠ DR. MANDRIL ☠',w/2,100)});
const sgn=new THREE.Mesh(new THREE.PlaneGeometry(5,1.25),new THREE.MeshBasicMaterial({map:sg}));sgn.position.set(13.85,3.6,0);sgn.rotation.y=-Math.PI/2;G.add(sgn);
// escombros y cajas
for(let i=0;i<10;i++)s8cBox(G,.4+Math.random()*.7,.3+Math.random()*.5,.4+Math.random()*.7,s8cMat(['#6a5a48','#555','#7a6a50'][i%3]),1.5+Math.random()*11,.25,(Math.random()<.5?-1:1)*(3+Math.random()*1.5),Math.random()*3);
// tubos con líquido negro en el pasillo
const tubes=[];for(let i=0;i<8;i++){const x=16+i*3,z=i%2?1.25:-1.25;s8cCyl(G,.3,.3,.1,MET,x,.05,z,14);s8cCyl(G,.3,.3,.1,MET,x,2.6,z,14);const gl=new THREE.Mesh(new THREE.CylinderGeometry(.26,.26,2.5,14),new THREE.MeshStandardMaterial({color:'#a8d8e8',transparent:true,opacity:.22,roughness:.05}));gl.position.set(x,1.35,z);G.add(gl);const lq=new THREE.Mesh(new THREE.CylinderGeometry(.23,.23,1.8,14),BLK);lq.position.set(x,1,z);G.add(lq);tubes.push(lq)}
for(let i=0;i<3;i++){const p=s8cCyl(G,.09,.09,25,MET,26.5,3.3-i*.18,(i-1)*.5,8);p.rotation.z=Math.PI/2}
// sala de copias: tanques con copias a medio hacer
const tanks=[];for(let r=0;r<2;r++)for(let i=0;i<5;i++){const x=42+i*4.2,z=r?6:-6;const tg=new THREE.Group();tg.position.set(x,0,z);G.add(tg);s8cCyl(tg,.75,.85,.4,DARK,0,.2,0,18);s8cCyl(tg,.75,.75,.3,DARK,0,3.25,0,18);
 const gl=new THREE.Mesh(new THREE.CylinderGeometry(.7,.7,2.8,18,1,true),new THREE.MeshStandardMaterial({color:'#9ef0c8',transparent:true,opacity:.2,roughness:.05,side:THREE.DoubleSide}));gl.position.y=1.8;tg.add(gl);
 const lq=new THREE.Mesh(new THREE.CylinderGeometry(.66,.66,2.6,18),new THREE.MeshStandardMaterial({color:'#2a8a5a',transparent:true,opacity:.35,emissive:'#0a3a20'}));lq.position.y=1.75;tg.add(lq);
 const sil=new THREE.Group();sil.position.y=1.1;tg.add(sil);const SM=s8cMat('#101010',{roughness:.3});s8cSph(sil,.32,SM,0,.55,0,.9,1.1,.9);s8cSph(sil,.24,SM,0,1.1,0);[-1,1].forEach(k=>{const a=s8cCyl(sil,.06,.05,.7,SM,0,.4,k*.32,6);a.rotation.x=k*.25});
 for(let j=0;j<3;j++){const tb=s8cCyl(tg,.04,.04,1.4,s8cMat('#30303a'),.5*Math.cos(j*2),3.9,.5*Math.sin(j*2),6)}
 tanks.push({g:tg,gl,lq,sil,x:TX14+x,z,broken:false})}
// terminal con los registros
const term=new THREE.Group();term.position.set(58.5,0,-8.4);G.add(term);s8cBox(term,1.6,1,.7,DARK,0,.5,0);const scT=s8cTex(160,100,(x,w,h)=>{x.fillStyle='#021008';x.fillRect(0,0,w,h);x.fillStyle='#30ff60';x.font='bold 12px monospace';['PROYECTO COPIAS','N-2 ...... ENVIADA','L-2 ...... ENVIADA','K-2 ...... ENVIADA','USUARIO: C?C?'].forEach((t,i)=>x.fillText(t,8,18+i*18))});
const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.8),new THREE.MeshBasicMaterial({map:scT}));scr.position.set(0,1.45,.36);scr.rotation.x=-.25;term.add(scr);s8eTerm={x:TX14+58.5,z:-7.6,read:false,scr};
// sala de cápsulas: 3 cápsulas grandes, la máquina de copias y el balcón de Coco
const pods=[];[44,50,56].forEach((x,i)=>{const pg=new THREE.Group();pg.position.set(x,0,45.4);G.add(pg);s8cCyl(pg,1.05,1.2,.5,MET,0,.25,0,22);s8cCyl(pg,1.05,1.05,.4,MET,0,4.2,0,22);for(let k=0;k<4;k++){const a=k/4*6.283+.4;s8cCyl(pg,.06,.06,3.6,DARK,Math.cos(a)*1.02,2.25,Math.sin(a)*1.02,6)}
 const gl=new THREE.Mesh(new THREE.CylinderGeometry(.98,.98,3.6,22,1,true),new THREE.MeshStandardMaterial({color:'#bfe8ff',transparent:true,opacity:.25,roughness:.02,side:THREE.DoubleSide}));gl.position.y=2.3;pg.add(gl);
 const lq=new THREE.Mesh(new THREE.CylinderGeometry(.94,.94,3.4,22),new THREE.MeshStandardMaterial({color:'#5fd0ff',transparent:true,opacity:.3,emissive:'#0a3040'}));lq.position.y=2.2;pg.add(lq);
 const lbT=s8cTex(160,40,(x,w,h)=>{x.fillStyle='#111';x.fillRect(0,0,w,h);x.fillStyle='#5fd0ff';x.font='bold 22px monospace';x.textAlign='center';x.fillText(['ORIGINAL: NICO','ORIGINAL: LUCHO','ORIGINAL: KIKO'][i],w/2,28)});const lb=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.4),new THREE.MeshBasicMaterial({map:lbT}));lb.position.set(0,.62,-1.22);lb.rotation.y=Math.PI;pg.add(lb);
 const L={intensity:0};
 pods.push({g:pg,gl,lq,L,hp:3,x:TX14+x,z:45.4,open:false,who:null})});
const ring=new THREE.Mesh(new THREE.TorusGeometry(1.6,.12,8,32),s8cMat('#30ffd0',{emissive:'#0a6050'}));ring.rotation.x=Math.PI/2;ring.position.set(50,.1,37);G.add(ring);s8cCyl(G,1.5,1.6,.12,DARK,50,.06,37,28);
const bal=new THREE.Group();bal.position.set(50,0,48.2);G.add(bal);s8cBox(bal,6,.2,1.4,MET,0,2.7,0);[-2.8,2.8].forEach(x=>s8cCyl(bal,.1,.1,2.7,DARK,x,1.35,-.6,8));s8cBox(bal,6,.08,.08,s8cMat('#c03030'),0,3.6,-.68);s8cBox(bal,2.2,.9,.6,DARK,0,3.25,.2);
sc.add(G);return{G,tubes,tanks,pods,ring}}
/* ---------- personajes ---------- */
function s8eMon(col,x,z,yaw){const c=mkChar(col,TX14+x,z,'mk');chars=chars.filter(q=>q!==c);c.x=c.lx=TX14+x;c.z=c.lz=z;c.yaw=c.tyaw=yaw||0;c.mode='none';try{pose(c,.016)}catch(e){}return c}
function s8eCopy(x,z){mkCuteF=false;let c;try{c=s8eMon(['#3d4a3d','#4a3d4a','#3d3d4a','#4a4a3d'][(Math.random()*4)|0],x,z,0)}finally{mkCuteF=null}try{redEyes(c)}catch(e){}try{bodyBlood(c,5,'#050505')}catch(e){}return{c,hp:2,st:'walk',atkCd:T+1,windE:0,stun:T+1.2,dead:false}}
function s8eLookAt(c,x,z){c.yaw=c.tyaw=Math.atan2(-(z-c.z),x-c.x)}
/* ---------- golpes ---------- */
function s8ePunch(){if(!s8e||!s8eGo||!me)return 0;let hit=0;const pw=(typeof vrPow!=='undefined'?vrPow:1);
if(s8ePh===2)s8eCopies.forEach(C=>{if(C.dead)return;if(Math.hypot(C.c.x-me.x,C.c.z-me.z)<2.4){hit++;C.hp-=pw>1.7?2:1;C.stun=T+.5;C.st='walk';const dx=C.c.x-me.x,dz=C.c.z-me.z,l=Math.hypot(dx,dz)||1;s8eMove(C.c,dx/l*1.2,dz/l*1.2);blood(C.c.x,1.3,C.c.z,8,'#070707',.07,1.3);thud();shake=.4;
 if(C.hp<=0){C.dead=true;C.c.dead=true;C.c.fallT=1;blackStain(C.c.x,C.c.z,.7);blood(C.c.x,1,C.c.z,30,'#070707',.1,2);crash();const left=s8eCopies.filter(q=>!q.dead).length;obj('👊 ¡Las copias despertaron! Derrótalas ('+(4-left)+'/4)');toast(left?'🖤 ¡Una copia menos! Quedan '+left:'🖤 ¡Derrotaste a todas las copias!',1.4)}}});
const B=s8eBoss;if(s8ePh===5&&B&&!B.dead&&Math.hypot(B.c.x-me.x,B.c.z-me.z)<2.5){if(T>B.stun&&Math.random()<(B.fury?.12:.25)){B.stun=T+.25;tone(1400,600,.2,'square',.06);toast('🛡 ¡Tu copia bloqueó!',.8);return hit+1}
 hit++;B.hp-=Math.round(8*pw);B.stun=T+(B.tired?.2:.35);B.st='walk';const dx=B.c.x-me.x,dz=B.c.z-me.z,l=Math.hypot(dx,dz)||1;s8eMove(B.c,dx/l*1.2,dz/l*1.2);blood(B.c.x,1.3,B.c.z,9,'#070707',.07,1.4);thud();shake=.5;
 const said=B.said||(B.said={});[[90,'👤 Tu copia: «Soy igual que tú… pero MEJOR.»'],[60,'👤 Tu copia: «¿Por qué no te rindes? ¡Yo soy el original ahora!»'],[30,'👤 Tu copia: «No… ¿cómo? ¡Tengo tu fuerza!» · Tú: «Pero no tienes mi historia.»']].forEach(([h,t])=>{if(B.hp<=h&&!said[h]){said[h]=1;s8cSay(t,3.4)}});
 if(B.hp<=0){B.hp=0;B.dead=true;s7cStop();obj('');s8ePh=55}}
if(s8ePh===6)s8ePods.forEach(P=>{if(P.open||Math.hypot(P.x-me.x,P.z-me.z)>2.6)return;hit++;P.hp--;shake=.4;tone(1600,900,.15,'square',.05);noise(.15,.25,6000);for(let k=0;k<8;k++)s8cSpark(P.x+(Math.random()-.5)*1.5,1+Math.random()*2,P.z-.9,'#cfefff');
 if(P.hp>0){P.gl.material.opacity=.25+(3-P.hp)*.15;toast('🔨 ¡Se está rompiendo! ('+P.hp+')',.9)}else s8eOpenPod(P)});
return hit}
function s8eOpenPod(P){P.open=true;P.gl.visible=false;crash();shake=.8;for(let k=0;k<30;k++)s8cSpark(P.x+(Math.random()-.5)*2,.5+Math.random()*3,P.z+(Math.random()-.5)*2,k%2?'#cfefff':'#5fd0ff');P.drain=T;const w=P.who;if(w){w.float=false;w.x=P.x;w.z=P.z-1.6;w.wake=T;try{w.hdG.rotation.x=0}catch(e){}}s8eFreed++;
 const L={Nico:'🐒 Nico: «¿Qué…? ¿Dónde estoy? …¿Lucho?»',Lucho:'🐒 Lucho: «¡Ay, mi cabeza! …¿Eres tú? ¡Estás vivo!»',Kiko:'🐒💗 Kiko: «¿Ya… ya es mi cumpleaños? Dormí muchísimo…»'};s8cSay(L[w.nm]||'',3.4);obj('🔓 Rompe las cápsulas y libera a los verdaderos ('+s8eFreed+'/3)');if(s8eFreed>=3)s8eFreeT=T+3.6}
/* ---------- acción ---------- */
function s8eActLabel(){if(s8ePh===1&&s8eTerm&&!s8eTerm.read&&Math.hypot(me.x-s8eTerm.x,me.z-s8eTerm.z)<2.4)return'💻 Leer la computadora';return''}
function s8eAct(){if(s8eActLabel()){s8eTerm.read=true;s8ePh=15}}
/* ---------- update ---------- */
function s8eUpd(dt){if(!s8e||!me||!s8eG)return;const mem=!!(s8eMemG&&s8eMemG.visible);
if(!mem){sc.fog.color.set('#0a1014');sc.background.set('#06090c');sc.fog.near=8;sc.fog.far=s8ePh>=4?55:38;amb.intensity=.3}try{moon.visible=false}catch(e){}pov=true;
const S=s8eL;s8eTubes.forEach((m,i)=>{m.scale.y=1+Math.sin(T*1.3+i)*.04});if(s8eRing){s8eRing.rotation.z+=dt*(s8ePh===4||s8ePh===5?3:.4);try{s8eRing.material.emissive.set(s8ePh===4?'#40ffff':'#0a6050')}catch(e){}}
s8eFlick-=dt;if(s8eFlick<0){s8eFlick=.05+Math.random()*(Math.random()<.1?.1:2.5);if(S.LF)S.LF.intensity=Math.random()<.2?.1:1}
if(S.LP){S.LP.position.set(me.x+Math.cos(pyaw)*.5,2.2,me.z-Math.sin(pyaw)*.5);S.LP.visible=!mem}
// cápsulas: los verdaderos flotando, y el líquido baja al romperlas
s8ePods.forEach(P=>{if(P.drain){const a=Math.min(1,(T-P.drain)/1.6);P.lq.scale.y=Math.max(.01,1-a);P.lq.position.y=2.2-a*1.7;P.L.intensity=.7*(1-a)}const w=P.who;if(!w||!w.g.visible)return;if(w.float){w.x=P.x;w.z=P.z;w.g.position.set(w.x,.9+Math.sin(T*1.2+P.x)*.06,w.z);w.g.rotation.y=-Math.PI/2;w.walking=false;try{w.hdG.rotation.x=.35}catch(e){}}else{w.walking=false;try{pose(w,dt)}catch(e){}}});
// Coco te sigue (por tu camino)
const C=s8eCoco;if(C&&C.g.visible&&C.follow&&!cineCam){if(T>s8eTrT){s8eTrT=T+.25;const L=s8eTrail[s8eTrail.length-1];if(!L||Math.hypot(L[0]-me.x,L[1]-me.z)>.6)s8eTrail.push([me.x,me.z]);if(s8eTrail.length>60)s8eTrail.shift()}
 const d=Math.hypot(me.x-C.x,me.z-C.z);if(d>2.3&&s8eTrail.length){const p=s8eTrail[0],ex=p[0]-C.x,ez=p[1]-C.z,ed=Math.hypot(ex,ez);if(ed<.4)s8eTrail.shift();else{const sp=Math.min(ed,(d>6?5.5:3.6)*dt);C.x+=ex/ed*sp;C.z+=ez/ed*sp;C.yaw=C.tyaw=Math.atan2(-ez,ex);C.walking=true}}else{C.walking=false;if(d<4)s8eLookAt(C,me.x,me.z)}if(d>25){C.x=me.x-Math.cos(pyaw)*1.5;C.z=me.z+Math.sin(pyaw)*1.5;s8eTrail=[]}try{pose(C,dt)}catch(e){}}
else if(C&&C.g.visible){C.walking=false;try{pose(C,dt)}catch(e){}C.g.position.y=C.fy||0}
if(!s8eGo||cineCam||over)return;
if(s8ePh===0&&s8eRoomOf(me.x,me.z)===2){s8ePh=1;s8cSay('Tanques… muchos tanques, con algo adentro. · 💻 Hay una computadora encendida al fondo.',4);obj('💻 Lee la computadora del fondo de la sala')}
if(s8ePh===2)s8eCopies.forEach(Q=>s8eFoeAI(Q,dt,2.9,.7,'Una copia de mono te ganó.'));
if(s8ePh===3&&s8eRoomOf(me.x,me.z)===4)s8ePh=35;
if(s8ePh===5&&s8eBoss)s8eBossAI(dt);if(s8ePh===6&&s8eFreed>=3&&T>s8eFreeT)s8ePh=7}
function s8eFoeAI(Q,dt,sp,wind,msg){const c=Q.c;if(Q.dead){try{pose(c,dt)}catch(e){}return}const[tx,tz]=s8eNext(c.x,c.z,me.x,me.z);const dx=tx-c.x,dz=tz-c.z,d=Math.hypot(dx,dz),pd=Math.hypot(me.x-c.x,me.z-c.z);
if(T<Q.stun){c.walking=false;try{pose(c,dt)}catch(e){}return}s8eLookAt(c,tx,tz);
if(Q.st==='wind'){c.walking=false;if(T>Q.windE){Q.st='walk';Q.atkCd=T+1.4;if(pd<2.3){if(typeof dodgeT!=='undefined'&&T<dodgeT)toast('💨 ¡Lo esquivaste!',.8);else if(blk8()){Q.stun=T+1.3}else if(inv<=0)ch5Hurt(msg)}}try{pose(c,dt)}catch(e){}return}
if(pd<1.8&&T>Q.atkCd){Q.st='wind';Q.windE=T+wind;toast('⚠ ¡Va a golpear! 🛡',.7);tone(420,600,.12,'square',.035)}
else if(pd>1.4){s8eMove(c,dx/d*sp*dt,dz/d*sp*dt);c.walking=true}else c.walking=false;try{pose(c,dt)}catch(e){}}
function s8eBossAI(dt){const B=s8eBoss,c=B.c;if(B.dead){try{pose(c,dt)}catch(e){}return}
if(!B.fury&&!B.furyDone&&B.hp<=55){B.fury=true;B.furyE=T+6;s8cSay('👤 Tu copia: «¡FURIA!» 🔴 ¡Se volvió más rápida! Aguanta…',2.6);shake=.8;tone(80,40,1,'sawtooth',.07);if(B.aura)B.aura.intensity=2.2}
if(B.fury&&T>B.furyE){B.fury=false;B.furyDone=true;B.tired=true;B.stun=T+3;if(B.aura)B.aura.intensity=0;s8cSay('😮‍💨 ¡Tu copia se cansó! ¡PÉGALE AHORA!',2.4)}
if(B.tired&&T>B.stun)B.tired=false;
s8eFoeAI(B,dt,B.fury?5:3.8,B.fury?.4:.55,'Tu propia copia te ganó…');if(B.st==='walk'&&B.atkCd>T+1)B.atkCd=T+(B.fury?.7:1.1);
if(!B.fury&&T>B.dashT&&Math.hypot(me.x-c.x,me.z-c.z)<4&&Math.random()<dt*.6){B.dashT=T+3;const a=Math.atan2(-(me.z-c.z),me.x-c.x)+(Math.random()<.5?1.4:-1.4);s8eMove(c,Math.cos(a)*1.8,-Math.sin(a)*1.8);toast('💨 ¡Tu copia esquivó!',.7)}
if(B.aura)B.aura.position.set(c.x,1.4,c.z)}
/* ---------- 💭 los recuerdos (capítulo 1, con los modelos viejos) ---------- */
function s8eMemBuild(){const G=new THREE.Group();G.position.set(TX14+200,0,0);sc.add(G);const MW=s8cMat('#c8b898'),MF=s8cMat('#a89878');
const box=(w,h,d,m,x,y,z)=>s8cBox(G,w,h,d,m,x,y,z);
// 1) el primer cuarto con la puerta de persiana
box(16,.1,12,MF,0,0,0);box(16,4,.2,MW,0,2,-6);box(.2,4,12,MW,-8,2,0);box(.2,4,12,MW,8,2,0);
const door=new THREE.Group();door.position.set(0,0,5.9);G.add(door);for(let i=0;i<10;i++)s8cBox(door,3,.36,.1,s8cMat('#8a8070',{metalness:.4}),0,.2+i*.38,0);
// 2) la calle con el coche
box(40,.1,10,s8cMat('#7a7468'),0,0,30);for(let i=0;i<8;i++)box(1.5,.02,.2,s8cMat('#e8e0c8'),-16+i*5,.07,30);
const car=new THREE.Group();car.position.set(-14,0,30);G.add(car);s8cBox(car,3.6,.8,1.7,s8cMat('#a03028',{metalness:.3}),0,.6,0);s8cBox(car,2,.65,1.5,s8cMat('#802820'),-.2,1.3,0);[[-1.2,.85],[1.2,.85],[-1.2,-.85],[1.2,-.85]].forEach(q=>{const w=s8cCyl(car,.34,.34,.25,s8cMat('#181818'),q[0],.34,q[1],14);w.rotation.x=Math.PI/2});
// 3) el bosque pasillo con la puerta
box(10,.1,44,s8cMat('#6a7a50'),0,0,72);for(let i=0;i<24;i++){const z=52+i*1.6,x=(i%2?-1:1)*(3.2+Math.random()*1.2);s8cCyl(G,.18,.25,3,s8cMat('#5a4630'),x,1.5,z,8);const cn=new THREE.Mesh(new THREE.ConeGeometry(1.3,3,10),s8cMat('#4a6a38'));cn.position.set(x,3.8,z);G.add(cn)}
const fdoor=new THREE.Group();fdoor.position.set(0,0,88);G.add(fdoor);s8cBox(fdoor,4,3.2,.25,s8cMat('#6a5a40'),0,1.6,0);
G.visible=false;return{G,door,car,fdoor}}
function s8eOld(kind,x,z){let o=null,mod=null;try{mod=musMod('A')}catch(e){}try{if(mod)o=kind==='mon'?mod.mkMon():mod.mkChar('#52b43a',x,z,'mk')}catch(e){o=null}
if(!o){o=kind==='mon'?mkMon():mkChar('#52b43a',x,z,'mk');chars=chars.filter(q=>q!==o);mod=null}
if(o.g.parent)o.g.parent.remove(o.g);s8eMemG.G.add(o.g);o.x=o.lx=x;o.z=o.lz=z;o.__mod=mod;if(o.type==='mon'){o.active=true}s8eMemObjs.push(o);return o}
function s8eOldPose(o,dt){try{if(o.__mod&&o.__mod.pose)o.__mod.pose(o,dt);else pose(o,dt)}catch(e){}}
async function s8eMemories(){const M=s8eMemG;M.G.visible=true;s8eG.visible=false;const ox=TX14+200;
try{if(!s8eVig){s8eVig=document.createElement('div');s8eVig.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:5;background:radial-gradient(ellipse at center,rgba(255,240,210,0) 40%,rgba(60,40,20,.75) 100%);backdrop-filter:sepia(.75) blur(1.2px);-webkit-backdrop-filter:sepia(.75) blur(1.2px)';document.body.appendChild(s8eVig)}s8eVig.style.display='block'}catch(e){}
sc.fog.color.set('#d8c8a8');sc.background.set('#d8c8a8');sc.fog.near=4;sc.fog.far=30;amb.intensity=1.1;const S=s8eL;S.LM.visible=true;
let anim=null;const loop=async(sec)=>{const t0=T;await until(()=>{const dt=1/60;if(anim)anim(T-t0,dt);return T-t0>=sec||over||skipReq})};
// recuerdo 1
const ms=[s8eOld('mk',-3,-2),s8eOld('mk',0,-3),s8eOld('mk',3,-1.5)];const mon=s8eOld('mon',0,8.5);ms.forEach(m=>{m.yaw=m.tyaw=Math.PI/2});mon.yaw=mon.tyaw=Math.PI/2;
S.LM.position.set(ox,6,0);cineCam=dt=>{handsG.visible=false;V1.set(ox,2.6,-5);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(ox,1.5,4)};
CAP.className='';CAP.textContent='💭 El primer cuarto… los monos verdes, el día que todo empezó.';
anim=(t,dt)=>{ms.forEach((m,i)=>{m.walking=t>1.6;if(t>1.6){m.z-=dt*1.5;m.yaw=Math.PI/2}s8eOldPose(m,dt)});mon.walking=t>1.4;if(t>1.4)mon.z=Math.max(3,mon.z-dt*3);s8eOldPose(mon,dt);if(t>1.2&&!M.d1){M.d1=1;try{crash()}catch(e){}shake=.8}if(t>1.2)M.door.children.forEach((s,i)=>{s.rotation.x=Math.min(1.3,(t-1.2)*3)*((i%2)?.6:-.4);s.position.z=Math.min(2,(t-1.2)*3)*(i%3?.3:.8)})};
await loop(4.2);if(over)return;CAP.textContent='💭 …y el monstruo rompió la puerta.';await loop(2.2);
// recuerdo 2
ms.forEach(m=>{m.g.visible=false});mon.x=6;mon.z=30;mon.yaw=mon.tyaw=Math.PI;
cineCam=dt=>{handsG.visible=false;V1.set(ox-2,3,24);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(ox+2,1,30)};S.LM.position.set(ox,6,30);CAP.textContent='💭 El coche… cuando lo atropellaste por primera vez.';
M.car.position.x=-14;const hitT=(6-1.8+14)/9;anim=(t,dt)=>{M.car.position.x=Math.min(10,-14+t*9);mon.walking=false;if(t>hitT){if(!M.d2){M.d2=1;try{crash()}catch(e){}shake=1}mon.x=6+Math.min(7,(t-hitT)*9)}s8eOldPose(mon,dt);if(t>hitT){mon.g.rotation.z=-Math.min(1.5,(t-hitT)*3);mon.g.position.y=Math.max(0,Math.sin(Math.min(1,(t-hitT)*1.6)*Math.PI)*1.5)}};
await loop(4.2);if(over)return;
// recuerdo 3
mon.g.rotation.z=0;mon.g.position.y=0;const run=ms[0];run.g.visible=true;run.x=0;run.z=60;mon.x=0;mon.z=54;
cineCam=dt=>{handsG.visible=false;V1.set(ox+1.5,2.4,run.z-5);cam.position.lerp(V1,Math.min(1,dt*3));cam.lookAt(ox,1.2,run.z+3)};S.LM.position.set(ox,6,72);CAP.textContent='💭 El bosque… corriendo hacia la puerta antes de que se cerrara.';
M.fdoor.position.y=3.2;anim=(t,dt)=>{run.walking=true;run.z=Math.min(89.5,60+t*7);run.yaw=run.tyaw=-Math.PI/2;mon.walking=true;mon.z=Math.min(86.5,54+t*6.6);mon.yaw=mon.tyaw=-Math.PI/2;s8eOldPose(run,dt);s8eOldPose(mon,dt);if(t>4.1){M.fdoor.position.y=Math.max(0,3.2-(t-4.1)*5)}};
await loop(4.6);if(over)return;CAP.textContent='💭 …lo lograste. Siempre lo lograbas.';await loop(2);
// salir del recuerdo
s8eMemObjs.forEach(o=>{try{o.g.parent&&o.g.parent.remove(o.g)}catch(e){}});s8eMemObjs=[];M.G.visible=false;M.d1=M.d2=0;M.door.children.forEach((s,i)=>{s.rotation.x=0;s.position.z=0});S.LM.visible=false;s8eG.visible=true;try{s8eVig.style.display='none'}catch(e){}flash=.6;CAP.textContent=''}
/* ---------- limpiar ---------- */
function s8eClean(){s8e=false;s8eGo=false;try{s7cStop()}catch(e){}s8eHid.forEach(o=>o.visible=true);s8eHid=[];try{pov=s8ePov0}catch(e){}
[s8eCoco,...s8eCopies.map(q=>q.c),s8eBoss&&s8eBoss.c,...s8eReal].forEach(c=>{if(c)try{sc.remove(c.g)}catch(e){}});s8eCoco=null;s8eCopies=[];if(s8eBoss&&s8eBoss.aura)try{sc.remove(s8eBoss.aura)}catch(e){}s8eBoss=null;s8eReal=[];
s8eMemObjs.forEach(o=>{try{o.g.parent&&o.g.parent.remove(o.g)}catch(e){}});s8eMemObjs=[];if(s8eMemG)s8eMemG.G.visible=false;try{if(s8eVig)s8eVig.style.display='none'}catch(e){}if(s8eG)s8eG.visible=false}
function s8eBpm(){return 64}
function s8eMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
/* ---------- el capítulo ---------- */
async function gameS8e(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',TX14+3,0,'mk');me.mode='none';pyaw=0;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=67;try{localStorage.setItem('mm_cap',67)}catch(e){}capBtn();s8e=true;s8eGo=false;s8ePh=0;s8eFreed=0;s8eFreeT=0;crouch=false;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-2;s8ePov0=pov;pov=true;try{setFov()}catch(e){}
CAP.textContent='Entrando al laboratorio…';await sleep(.05);
if(!s8eG){const B=s8eBuild();s8eG=B.G;const S=s8eL;s8eTubes=B.tubes;s8eTanks=B.tanks;s8eRing=B.ring;s8ePods=B.pods;
 const mk=(c,i,d,x,y,z)=>{const L=new THREE.PointLight(c,i,d,1.6);L.position.set(x,y,z);s8eG.add(L);s8eLights.push(L);return L};
 S.LF=mk('#cfe8ff',1,16,7,4.5,0);mk('#cfe8ff',.7,14,26,3.2,0);mk('#9ef0c8',.9,22,50,5,0);mk('#cfe8ff',.6,12,50,3.2,20);mk('#ff4040',.9,26,50,6,40);
 S.LP=new THREE.PointLight('#fff2d8',.6,8,1.8);sc.add(S.LP);S.LM=new THREE.PointLight('#fff0d0',1.4,60,1.2);S.LM.visible=false;sc.add(S.LM);s8eMemG=s8eMemBuild()}
const S=s8eL;s8eG.visible=true;S.LP.visible=true;
s8eTanks.forEach(t=>{t.broken=false;t.gl.visible=true;t.lq.visible=true;t.sil.visible=true});s8ePods.forEach(P=>{P.hp=3;P.open=false;P.drain=0;P.gl.visible=true;P.gl.material.opacity=.25;P.lq.scale.y=1;P.lq.position.y=2.2;P.L.intensity=.7});if(s8eTerm)s8eTerm.read=false;
s8eHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight)&&o.visible&&o!==S.LP){let p=o,mine=false;while(p){if(p===s8eG){mine=true;break}p=p.parent}if(!mine){o.visible=false;s8eHid.push(o)}}});
try{if(!s7cTr.rob||!s7cTr.cru)s7cLd=false;s7cLoadTr()}catch(e){}
// los verdaderos, dormidos en sus cápsulas
s8eReal=[];[['Nico','#7a6a8a'],['Lucho','#9a8a6a'],['Kiko','#ff7eb6']].forEach(([nm,col],i)=>{const P=s8ePods[i];mkCuteF=nm==='Kiko'?null:false;let c;try{c=s8eMon(col,P.x-TX14,P.z,-Math.PI/2)}finally{mkCuteF=null}c.nm=nm;c.float=true;P.who=c;s8eReal.push(c);
 if(nm==='Lucho'){try{const hm=new THREE.Mesh(new THREE.SphereGeometry(.34,12,8,0,6.3,0,1.5),s8cMat('#e8c33a'));hm.position.set(0,.18,0);c.hdG.add(hm)}catch(e){}}
 if(nm==='Kiko')try{s8cKikoPin(c)}catch(e){}});
s8eCoco=s8eMon('#d88a3a',1.5,1.5,0);s8eCoco.follow=false;s8eCoco.g.visible=false;s8eTrail=[];s8eCopies=[];s8eBoss=null;
me.x=me.lx=TX14+3;me.z=me.lz=0;pyaw=0;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🐒 TEMPORADA 8 · CAPÍTULO 5';await sleep(2.2);CAP.textContent='LOS VERDADEROS';await sleep(2.4);CAP.className='';CAP.textContent='';
cineCam=dt=>{handsG.visible=false;V1.set(TX14+1,2.4,-3.6);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX14+10,2.4,0)};skipOn();await fadeTo(0,1.2);
if(!await s8cLines(['Coco ya no podía hacerle daño a nadie… pero la sangre negra seguía VIVA.','Regresaste al laboratorio del Dr. Mandril: había una parte que todavía no conocías.','Las luces parpadeaban… y en las paredes había tubos llenos de algo NEGRO.'])){skipOff();return}skipOff();cineCam=null;
s8eGo=true;obj('🧪 Explora la parte nueva del laboratorio (sigue el pasillo)');
await until(()=>over||s8ePh===15);if(over)return;
/* la computadora */
s8eGo=false;cineCam=dt=>{handsG.visible=true;V1.set(s8eTerm.x-1,1.8,s8eTerm.z+.8);cam.position.lerp(V1,Math.min(1,dt*3));cam.lookAt(s8eTerm.x,1.4,s8eTerm.z-.8)};skipOn();
await s8cLines(['💻 «PROYECTO COPIAS — Dr. Mandril»','💻 «Copia N-2 (Nico): ENVIADA ✓ · Copia L-2 (Lucho): ENVIADA ✓ · Las copias tienen sangre NEGRA.»','💻 «Los ORIGINALES: guardados en la SALA DE CÁPSULAS.»','…¿Entonces el Nico y el Lucho que te traicionaron… eran COPIAS?','💻 «Después de la caída del Doctor: Copia K-2 (Kiko): ENVIADA ✓ · Usuario: COCO»','💻 «Último archivo: si alguien lee esto, activar PROTOCOLO ESPEJO.»','🚨 ¡ALARMA! Los tanques empezaron a romperse…'],3.1);skipOff();if(over)return;
/* las copias despiertan */
s8eTanks.filter((t,i)=>i%3===0||i===4).slice(0,4).forEach(t=>{t.broken=true;t.gl.visible=false;t.lq.visible=false;t.sil.visible=false;crash();for(let k=0;k<16;k++)s8cSpark(t.x,1.5,t.z,k%2?'#2a8a5a':'#cfefff');blackStain(t.x,t.z,1);s8eCopies.push(s8eCopy(t.x-TX14,t.z+(t.z>0?-1.2:1.2)))});shake=1;
cineCam=null;s8ePh=2;s8eGo=true;try{s7cPlay('cru')}catch(e){}obj('👊 ¡Las copias despertaron! Derrótalas (0/4)');s8cSay('🖤 ¡COPIAS! Sangran negro, igual que Nico…',3.4);
await until(()=>over||s8eCopies.every(q=>q.dead));if(over)return;try{s7cStop()}catch(e){}
s8ePh=3;obj('🚪 Ve a la Sala de Cápsulas (el pasillo del norte)');s8cSay('Las copias quedaron en charcos negros… y del pasillo del norte salía una luz azul.',3.6);
await until(()=>over||s8ePh===35);if(over)return;
/* la sala de cápsulas: Coco era el jefe */
s8eGo=false;s8ePh=4;const co=s8eCoco;co.g.visible=false;
me.x=TX14+50;me.z=31;pyaw=Math.PI/2;
cineCam=dt=>{handsG.visible=false;V1.set(TX14+50,2.6,32);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(TX14+50,2.4,45)};skipOn();

await s8cLines(['Ahí estaban: tres cápsulas… y adentro, dormidos, NICO, LUCHO y KIKO. Los de VERDAD.','📢 Una grabación de Coco empezó a sonar: «Si estás oyendo esto… es porque me ganaste.»','📢 Coco: «Pero la sangre negra no es mía. Está VIVA… y aprende de todo lo que toca.»','📢 Coco: «Y ya te tocó a ti. PROTOCOLO ESPEJO: activado.»','La sangre negra de los tubos empezó a correr hacia la máquina del centro…'],3.3);skipOff();if(over)return
/* tu copia sale de la máquina */
tone(200,900,1.4,'sawtooth',.06);shake=1.2;flash=.6;cineCam=dt=>{handsG.visible=false;V1.set(TX14+50,2.2,32);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(TX14+50,1.3,37)};
mkCuteF=false;let bc;try{bc=s8eMon('#52b43a',50,37,-Math.PI/2)}finally{mkCuteF=null}try{redEyes(bc)}catch(e){}try{bodyBlood(bc,6,'#050505')}catch(e){}bc.g.scale.setScalar(1.12);const aura=new THREE.PointLight('#ff2020',0,6,1.6);sc.add(aura);
s8eBoss={c:bc,hp:120,st:'walk',atkCd:T+2,windE:0,stun:T+1.6,dead:false,aura,dashT:T+3,fury:false,furyDone:false,tired:false};for(let k=0;k<40;k++)s8cSpark(TX14+50,1+Math.random()*2,37,'#30ffd0');
CAP.className='furia';CAP.textContent='👤 TU COPIA';await sleep(2);CAP.className='';if(over)return
cineCam=null;s8ePh=5;s8eGo=true;try{s7cPlay('rob')}catch(e){}obj('👊 ¡Pelea contra TU COPIA! Bloquea 🛡 y esquiva 💨');s8cSay('👤 Tu copia: «Hola… yo.»',2.4);
await until(()=>over||s8ePh===55);if(over)return;
/* la copia se derrite; Coco huye */
s8eGo=false;const B=s8eBoss;cineCam=dt=>{handsG.visible=false;V1.set(me.x,2,me.z);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(B.c.x,.8,B.c.z)};tone(300,40,1.6,'sawtooth',.07);
const m0=T;await until(()=>{const a=Math.min(1,(T-m0)/2);B.c.g.scale.set(1.12,1.12*(1-a*.92),1.12);if(Math.random()<.3)blood(B.c.x,.3,B.c.z,3,'#070707',.06,.6);return a>=1||over});if(over)return;B.c.g.visible=false;blackStain(B.c.x,B.c.z,1.8);if(B.aura)B.aura.intensity=0;
CAP.textContent='Tu copia se derritió en un charco negro…';await sleep(2.2);if(over)return;
if(!await s8cLines(['📢 La grabación de Coco se cortó con un chillido… y las alarmas se apagaron.'],3))return;
cineCam=null;s8ePh=6;s8eGo=true;obj('🔓 Rompe las cápsulas y libera a los verdaderos (0/3)');s8cSay('👊 ¡Golpea los vidrios de las cápsulas!',2.6);
await until(()=>over||s8ePh===7);if(over)return;
/* el reencuentro */
s8eGo=false;const[ni,lu,ki]=s8eReal;ni.x=me.x+1.6;ni.z=me.z+2.2;lu.x=me.x-.4;lu.z=me.z+2.6;ki.x=me.x+2.6;ki.z=me.z+.4;[ni,lu,ki].forEach(c=>{c.float=false;s8eLookAt(c,me.x,me.z);try{pose(c,.016)}catch(e){}});
cineCam=dt=>{handsG.visible=false;V1.set(me.x-1,2,me.z-1.2);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(me.x+1.2,1.4,me.z+2.2)};skipOn();
await s8cLines(['Les contaste todo: las copias, la traición, la furia, el Doctor…','🐒 Lucho: «¿Entonces… el que te traicionó no era yo? Yo JAMÁS te haría eso.»','🐒 Nico: «Hermano… creí que nunca te iba a volver a ver.» · 🐒 Lucho: «Nico…»','🐒 Nico: «Oye… ¿te acuerdas de cómo empezó todo?»','Cerraste los ojos… y te acordaste.'],3.2);skipOff();if(over)return;
await fadeTo(1,.8);if(over)return;skipOn();const memP=s8eMemories();await fadeTo(0,.8);await memP;skipOff();if(over)return;
cineCam=dt=>{handsG.visible=false;V1.set(me.x-1,2,me.z-1.2);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(me.x+1.2,1.4,me.z+2.2)};
if(!await s8cLines(['🐒 Nico: «Siempre fuimos un equipo… aunque esas copias te hicieran creer lo contrario.»','🐒💗 Kiko: «¿Mi copia hizo QUÉ? …Yo nunca te haría daño.»','🐒💗 Kiko: «Aunque… lo del diario… esa parte sí la escribí yo. Antes de que me encerraran. 💗»','Pero en el charco negro de tu copia… algo se MOVIÓ.'],3.4))return;
unlock('s8_5');await fadeTo(1,1);cineCam=null;s8eClean();await fadeTo(0,.3);
showMenu('🐒 TEMPORADA 8 · CAPÍTULO 5','LOS VERDADEROS\nEn una parte escondida del laboratorio descubriste la verdad: el Nico y el Lucho que te traicionaron eran COPIAS con sangre negra.\nLa grabación de Coco activó el PROTOCOLO ESPEJO, y la sangre negra hizo una copia de TI.\nPeleaste contra tu propia copia y la derrotaste.\nRompiste las cápsulas y liberaste a los verdaderos Nico, Lucho y Kiko… y recordaste cómo empezó todo.\nPero en el charco negro de tu copia, algo se movió…\nContinuará: Temporada 8 · Capítulo 6.','Jugar otra vez',null)}
