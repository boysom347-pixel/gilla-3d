/* ---------- TEMPORADA 9 · LA CIUDAD DE LOS MONOS · capítulo 1: LA CIUDAD ESCONDIDA ---------- */
// Otro protagonista. Todos tienen piernas (cuerpo del modo VR). Tú: tierno con medias. Los demás: serios. chapPick 73.
var s9aOldM=[],TX18=54000,s9a=false,s9aGo=false,s9aG=null,s9aHid=[],s9aPh=0,s9aMe=null,s9aNpc=[],s9aBul=[],s9aAbu=null,s9aAlc=null,s9aVen=null,s9aL={},s9aPov0=true,s9aHouses=[],s9aIn=false,s9aTease=0,s9aNight=0,s9aGrate=null,s9aEyes=null,s9aSockOn=false,s9aBread=false;
const S9A_W=30,S9A_HOME=[TX18+90,0];
function s9aOK(x,z){const lx=x-TX18;if(typeof modFly!=='undefined'&&modFly)return true;
if(s9aIn){return Math.abs(x-S9A_HOME[0])<3.6&&Math.abs(z-S9A_HOME[1])<3.6&&!(Math.abs(x-S9A_HOME[0]+2.2)<1.1&&Math.abs(z-S9A_HOME[1]-2.4)<.8)}
if(Math.abs(lx)>S9A_W-.6||Math.abs(z)>S9A_W-.6)return false;for(const h of s9aHouses){if(Math.abs(lx-h[0])<h[2]/2+.35&&Math.abs(z-h[1])<h[3]/2+.35)return false}if(Math.hypot(lx,z)<2.2)return false;return true}
/* ---------- un mono con piernas ---------- */
function s9aMon(col,x,z,opt,sock){const B=mkVRBody(col,sock||'',opt||{serious:true});sc.add(B.g);const o={B,x,z,yaw:0,tx:x,tz:z,wait:0,spd:1.6+Math.random()*.6,hat:null};B.g.position.set(x,0,z);return o}
function s9aPose(o,dt){o.B.g.position.set(o.x,0,o.z);o.B.g.rotation.y=o.yaw;vrBodyPose(o.B,{hands:null,headH:1.62,wx:o.x,wz:o.z,dt,showHead:true})}
function s9aWalkTo(o,tx,tz,dt,sp){const dx=tx-o.x,dz=tz-o.z,d=Math.hypot(dx,dz);if(d<.15)return true;const s=Math.min(d,(sp||o.spd)*dt);const nx=o.x+dx/d*s,nz=o.z+dz/d*s;if(s9aOK(nx,nz)){o.x=nx;o.z=nz}else if(s9aOK(nx,o.z))o.x=nx;else if(s9aOK(o.x,nz))o.z=nz;else{o.tx=o.x;o.tz=o.z;return true}o.yaw=Math.atan2(-dz,dx);return false}
function s9aHat(o,kind){const h=new THREE.Group();if(kind==='top'){s8cCyl(h,.17,.17,.32,s8cMat('#141414'),0,.16,0,16);s8cCyl(h,.27,.27,.03,s8cMat('#141414'),0,0,0,18);s8cCyl(h,.175,.175,.06,s8cMat('#a01818'),0,.05,0,16)}else if(kind==='scarf'){const r=new THREE.Mesh(new THREE.TorusGeometry(.17,.05,8,16),s8cMat('#c04040'));r.rotation.x=Math.PI/2;h.add(r);h.position.y=-.32}else if(kind==='glasses'){[-1,1].forEach(k=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.05,.008,6,14),s8cMat('#222'));r.rotation.y=Math.PI/2;r.position.set(.24,.03,k*.08);h.add(r)});const b=new THREE.Mesh(new THREE.BoxGeometry(.01,.01,.06),s8cMat('#222'));b.position.set(.25,.03,0);h.add(b)}else if(kind==='cap'){s8cSph(h,.21,s8cMat('#2a4a9a'),0,.06,0,1,.5,1);s8cBox(h,.22,.02,.24,s8cMat('#2a4a9a'),.17,.02,0)}
h.position.y+=kind==='glasses'?0:.17;o.B.hd.add(h);o.hat=h;return h}
/* ---------- la ciudad ---------- */
function s9aBuild(){const G=new THREE.Group();G.position.x=TX18;
const cob=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#7a7064';x.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=['#8a8074','#6e665a','#857a6c'][(i*3+j)%3];x.beginPath();x.ellipse(i*16+8+(j%2)*4,j*16+8,7,6,0,0,6.3);x.fill()}});if(cob)cob.repeat.set(20,20);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(S9A_W*2,S9A_W*2),s8cMat('#7a7064',{map:cob,roughness:.95}));fl.rotation.x=-Math.PI/2;G.add(fl);
// muralla
const WM=s8cMat('#9a8c74',{roughness:.95});[[0,-S9A_W,S9A_W*2,1.2],[0,S9A_W,S9A_W*2,1.2],[-S9A_W,0,1.2,S9A_W*2],[S9A_W,0,1.2,S9A_W*2]].forEach(w=>s8cBox(G,w[2],7,w[3],WM,w[0],3.5,w[1]));for(let i=-S9A_W;i<=S9A_W;i+=3){[[i,-S9A_W],[i,S9A_W],[-S9A_W,i],[S9A_W,i]].forEach(p=>s8cBox(G,1.1,1,1.1,WM,p[0],7.4,p[1]))}
// casas con techos de colores
const ROOF=['#a03a2a','#2a5a8a','#3a7a3a','#8a6a2a','#6a3a7a'],WALL=['#e8dcc0','#d8c8a8','#f0e8d8','#c8b898'];
s9aHouses=[];const addH=(x,z,w,d,h,i)=>{s9aHouses.push([x,z,w,d]);const hg=new THREE.Group();hg.position.set(x,0,z);G.add(hg);s8cBox(hg,w,h,d,s8cMat(WALL[i%4]),0,h/2,0);const rf=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.78,1.8,4),s8cMat(ROOF[i%5]));rf.position.y=h+.9;rf.rotation.y=Math.PI/4;rf.scale.set(w/Math.max(w,d),1,d/Math.max(w,d));hg.add(rf);
 const dm=s8cMat('#5a3a22');[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{if(a)s8cBox(hg,.06,1.9,1,dm,a*(w/2+.01),.95,0);else s8cBox(hg,1,1.9,.06,dm,0,.95,b*(d/2+.01))});
 for(let k=0;k<2;k++){const wm=new THREE.MeshBasicMaterial({color:'#ffd88a'});s8cBox(hg,.06,.6,.6,wm,w/2+.02,h*.62,(k-.5)*d*.5);s8cBox(hg,.06,.6,.6,wm,-w/2-.02,h*.62,(k-.5)*d*.5)}};
let hi=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){if(Math.abs(i)<=1&&Math.abs(j)<=1)continue;if(i===0||j===0)continue;const x=i*7.5,z=j*7.5;addH(x,z,4.2+Math.random()*.8,4.2+Math.random()*.8,2.8+Math.random()*1.2,hi++)}
// la casa de la abuela (puerta naranja)
addH(-7.5,7.5,4.6,4.6,3.2,7);s9aHomeDoor=[TX18-7.5+2.75,7.5];const hd=s8cBox(G,.1,1.9,1,s8cMat('#e07a20'),-7.5+2.33,.95,7.5);
// plaza con fuente
const fu=new THREE.Group();G.add(fu);s8cCyl(fu,1.9,2.1,.6,s8cMat('#b0a890'),0,.3,0,24);const wat=s8cCyl(fu,1.7,1.7,.05,s8cMat('#4a8ac0',{roughness:.1,metalness:.3}),0,.58,0,24);s8cCyl(fu,.25,.35,1.6,s8cMat('#b0a890'),0,1.2,0,12);s8cSph(fu,.45,s8cMat('#b0a890'),0,2.1,0,1,.5,1);
// torre del alcalde con balcón
s9aHouses.push([0,-10.5,5.2,4.2]);const tw=new THREE.Group();tw.position.set(0,0,-9);G.add(tw);s8cBox(tw,5,9,4,s8cMat('#c8b89a'),0,4.5,-1.5);s8cBox(tw,5.6,.3,1.6,s8cMat('#8a7a5a'),0,4.6,1.2);for(let k=-2;k<=2;k++)s8cBox(tw,.08,.8,.08,s8cMat('#5a4a2a'),k*1.2,5.1,1.95);const clock=s8cTex(96,96,(x,w,h)=>{x.fillStyle='#f4ecd8';x.beginPath();x.arc(48,48,44,0,6.3);x.fill();x.strokeStyle='#222';x.lineWidth=4;x.stroke();x.fillStyle='#222';for(let i=0;i<12;i++){const a=i/12*6.283;x.fillRect(48+Math.cos(a)*36-2,48+Math.sin(a)*36-2,4,4)}x.lineWidth=5;x.beginPath();x.moveTo(48,48);x.lineTo(48,16);x.moveTo(48,48);x.lineTo(72,48);x.stroke()});const ck=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),new THREE.MeshBasicMaterial({map:clock}));ck.position.set(0,7.4,.52);tw.add(ck);
const ban=s8cTex(256,64,(x,w,h)=>{x.fillStyle='#a01818';x.fillRect(0,0,w,h);x.fillStyle='#ffd060';x.font='bold 26px sans-serif';x.textAlign='center';x.fillText('NADIE SALE DESPUÉS DE LAS 10',w/2,42)});const bn=new THREE.Mesh(new THREE.PlaneGeometry(4.8,1.2),new THREE.MeshBasicMaterial({map:ban}));bn.position.set(0,3.4,.52);tw.add(bn);
// mercado con puestos
const STALL=[['#d84a3a','🍞'],['#3a8ad8','🍌'],['#3aa04a','🥬'],['#d8a03a','🧀']];STALL.forEach((st,i)=>{const sg=new THREE.Group();sg.position.set(9+i*0,0,-3+i*2.2-1);sg.position.set(8.2,0,-3.4+i*2.3);sg.rotation.y=-Math.PI/2;G.add(sg);s8cBox(sg,1.8,.9,.8,s8cMat('#8a5a32'),0,.45,0);[[-.85,-.35],[.85,-.35],[-.85,.35],[.85,.35]].forEach(q=>s8cCyl(sg,.04,.04,2.2,s8cMat('#6a4a2a'),q[0],1.1,q[1],6));const aw=s8cBox(sg,2,.06,1.1,s8cMat(st[0]),0,2.2,.1);aw.rotation.x=.18;for(let k=0;k<5;k++)s8cSph(sg,.1,s8cMat(['#d8a050','#f0d040','#4a9a3a','#f0c040'][i]),-.6+k*.3,.98,0,1,.8,1)});s9aHouses.push([8.2,0,1.2,9.5]);
// faroles
const lamps=[];for(let i=0;i<10;i++){const a=i/10*6.283;const x=Math.cos(a)*5,z=Math.sin(a)*5;s8cCyl(G,.06,.08,2.8,s8cMat('#222'),x,1.4,z,8);const lb=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),new THREE.MeshBasicMaterial({color:'#ffe0a0'}));lb.position.set(x,2.9,z);G.add(lb);lamps.push(lb)}
// la coladera (rejilla del drenaje) en la calle frente a tu casa
const gr=new THREE.Group();gr.position.set(-7.5,0.02,3.75);G.add(gr);s8cCyl(gr,.6,.6,.04,s8cMat('#2a2a2a',{metalness:.7}),0,0,0,18);for(let k=-2;k<=2;k++)s8cBox(gr,.06,.05,1.05,s8cMat('#111'),k*.2,.03,0);const eyes=new THREE.Group();eyes.position.y=-.02;gr.add(eyes);[-1,1].forEach(k=>s8cSph(eyes,.06,new THREE.MeshBasicMaterial({color:'#ffe040'}),.08,0,k*.13,1,.4,1.4));eyes.visible=false;s9aGrate=gr;s9aEyes=eyes;
// cielo: el sol y las estrellas
const st=[];for(let i=0;i<120;i++){const a=Math.random()*6.283,e=.3+Math.random()*1.1;const s=new THREE.Mesh(new THREE.SphereGeometry(.3,4,3),new THREE.MeshBasicMaterial({color:'#ffffff'}));s.position.set(Math.cos(a)*90*Math.cos(e),90*Math.sin(e),Math.sin(a)*90*Math.cos(e));s.visible=false;G.add(s);st.push(s)}
// la casa por dentro (lejos)
const IN=new THREE.Group();IN.position.set(90,0,0);G.add(IN);const wd=s8cTex(64,64,(x,w,h)=>{x.fillStyle='#8a5a34';x.fillRect(0,0,w,h);for(let i=0;i<4;i++){x.fillStyle=i%2?'#7d5030':'#936238';x.fillRect(0,i*16,w,15)}});if(wd)wd.repeat.set(3,3);const f2=new THREE.Mesh(new THREE.PlaneGeometry(8,8),s8cMat('#8a5a34',{map:wd}));f2.rotation.x=-Math.PI/2;f2.position.y=.01;IN.add(f2);
[[0,-4,8,.2],[0,4,8,.2],[-4,0,.2,8],[4,0,.2,8]].forEach(w=>s8cBox(IN,w[2],3.2,w[3],s8cMat('#e8d8b8'),w[0],1.6,w[1]));const c2=new THREE.Mesh(new THREE.PlaneGeometry(8,8),s8cMat('#d8c8a8'));c2.rotation.x=Math.PI/2;c2.position.y=3.2;IN.add(c2);
s8cBox(IN,1.6,.5,2.2,s8cMat('#6a4a3a'),2.6,.25,-2.6);s8cBox(IN,1.5,.2,2.1,s8cMat('#e8e0f0'),2.6,.6,-2.6);s8cBox(IN,1.5,.15,1.4,s8cMat('#a04060'),2.6,.75,-2.3);// cama
s8cBox(IN,1.6,.8,.8,s8cMat('#8a6a4a'),-2.2,.4,2.4);s8cCyl(IN,.18,.15,.24,s8cMat('#c0c0c0'),-2.2,.92,2.4,10);// mesa y olla
const knit=new THREE.Group();knit.position.set(-1,0,-2.6);IN.add(knit);s8cBox(knit,1,.9,.8,s8cMat('#a07050'),0,.45,0);s8cSph(knit,.18,s8cMat('#ff7eb6'),.2,1,0);s8cSph(knit,.16,s8cMat('#7cd0ff'),-.15,1,.1);s8cCyl(knit,.01,.01,.5,s8cMat('#ddd'),.2,1.1,0,4).rotation.z=.7;// estambre
const win=s8cBox(IN,.04,1,1.4,new THREE.MeshBasicMaterial({color:'#9ac0e8'}),3.87,1.7,1);{const fr=s8cMat('#f4f0e4');s8cBox(IN,.1,.1,1.6,fr,3.85,2.25,1);s8cBox(IN,.1,.1,1.6,fr,3.85,1.15,1);s8cBox(IN,.1,1.2,.1,fr,3.85,1.7,.25);s8cBox(IN,.1,1.2,.1,fr,3.85,1.7,1.75);s8cBox(IN,.08,1,.06,fr,3.84,1.7,1);s8cBox(IN,.08,.06,1.4,fr,3.84,1.7,1);s8cBox(IN,.25,.06,1.7,s8cMat('#c8a878'),3.8,1.1,1);const cu=s8cMat('#e06a8a');s8cBox(IN,.06,1.5,.35,cu,3.8,1.6,.05);s8cBox(IN,.06,1.5,.35,cu,3.8,1.6,1.95);s8cCyl(IN,.03,.03,2.3,s8cMat('#8a6a4a'),3.8,2.4,1,6).rotation.x=Math.PI/2;s8cCyl(IN,.1,.08,.18,s8cMat('#b85a3a'),3.78,1.22,1.5,8);s8cSph(IN,.13,s8cMat('#4aa040'),3.78,1.4,1.5)}{const dm=s8cMat('#e8842a'),fr=s8cMat('#6a4a2a');s8cBox(IN,1.2,2.2,.08,dm,0,1.1,3.86);s8cBox(IN,.12,2.35,.12,fr,-.66,1.17,3.86);s8cBox(IN,.12,2.35,.12,fr,.66,1.17,3.86);s8cBox(IN,1.44,.12,.12,fr,0,2.3,3.86);s8cBox(IN,.9,.7,.03,s8cMat('#d0741f'),0,1.6,3.81);s8cBox(IN,.9,.7,.03,s8cMat('#d0741f'),0,.6,3.81);s8cSph(IN,.07,s8cMat('#ffd040'),.42,1.05,3.78);s8cBox(IN,1.3,.03,.6,s8cMat('#a04a3a'),0,.02,3.3)}const pic=s8cTex(64,80,(x,w,h)=>{x.fillStyle='#f4ecd8';x.fillRect(0,0,w,h);x.fillStyle='#7a6a5a';x.beginPath();x.arc(32,32,16,0,6.3);x.fill();x.fillStyle='#e8e4da';x.fillRect(18,52,28,20);x.fillStyle='#333';x.font='9px sans-serif';x.textAlign='center';x.fillText('ABUELO',32,76)});s8cBox(IN,.04,.9,.7,s8cMat('#fff',{map:pic}),-3.95,1.8,-1);
sc.add(G);return{G,lamps,st,win,IN}}
var s9aHomeDoor=null;
/* ---------- 👊 pegarle a los bullies ---------- */
function s9aPunch(){if(!s9a||!s9aGo||!me||s9aIn)return 0;let hit=0;const pw=(typeof vrPow!=='undefined'?vrPow:1);
s9aBul.forEach(o=>{if(!o.B.g.visible||o.fled||Math.hypot(o.x-me.x,o.z-me.z)>2.3)return;hit++;o.hp=(o.hp===undefined?3:o.hp)-(pw>1.7?2:1);o.stun=T+.8;const dx=o.x-me.x,dz=o.z-me.z,l=Math.hypot(dx,dz)||1;for(let k=0;k<8;k++){const nx=o.x+dx/l*.22,nz=o.z+dz/l*.22;if(s9aOK(nx,nz)){o.x=nx;o.z=nz}}o.yaw=Math.atan2(-(me.z-o.z),me.x-o.x);o.hurt=T+.5;try{thud()}catch(e){}shake=.3;for(let k=0;k<6;k++)s8cSpark(o.x,1.4,o.z,'#ffe060');
 if(o.hp>0){const L=['🐒 Bully: «¡AY! ¡Oye!»','🐒 Bully: «¡Me pegó el de las medias!»','🐒 Bully: «¡Eso no se vale!»'];s8cSay(L[(Math.random()*L.length)|0],1.8)}
 else{o.fled=true;o.runE=T+5;const a=Math.atan2(dz,dx);o.tx=o.x+Math.cos(a)*18;o.tz=o.z+Math.sin(a)*18;const L=['🐒 Bully: «¡AAAH! ¡Se lo voy a decir al alcalde!» (y se fue corriendo)','🐒 Bully: «¡Ya, ya, me rindo!» (y se fue corriendo)','🐒 Bully: «¡Mamaaaá!» (y se fue corriendo)'];s8cSay(L[(Math.random()*L.length)|0],2.6);
  const left=s9aBul.filter(q=>!q.fled).length;if(!left)setTimeout(()=>{if(s9a)s8cSay('😤 Ya nadie se burla de tus medias.',2.4)},2700)}});
return hit}
/* ---------- acción ---------- */
function s9aActLabel(){if(!me)return'';
if(s9aIn){if(s9aPh===0&&!s9aSockOn)return'🧦 Ponerte las medias que te tejió';if(s9aPh===0&&s9aSockOn&&s9aNear(s9aAbu,2.4))return'💬 Hablar con la abuela';if(s9aPh===0&&s9aSockOn)return'';if(s9aPh===4&&s9aNear(s9aAbu,2.4))return'🍞 Darle el pan a la abuela';if(s9aPh===6&&Math.hypot(me.x-(S9A_HOME[0]+3.6),me.z-(S9A_HOME[1]+1))<1.8)return'👂 Asomarte por la ventana';if(s9aPh===1&&Math.hypot(me.x-S9A_HOME[0],me.z-(S9A_HOME[1]+3.4))<1.5)return'🚪 Salir';return''}
if(s9aPh===4&&s9aHomeDoor&&Math.hypot(me.x-s9aHomeDoor[0],me.z-s9aHomeDoor[1])<1.8)return'🚪 Entrar a tu casa';
if(s9aPh===1&&s9aVen&&s9aNear(s9aVen,2.6))return'🍞 Comprar pan';
const b=s9aBul.find(q=>!q.fled&&s9aNear(q,2.2));if(b&&s9aPh>=1&&s9aPh<=4)return'💬 «Déjenme en paz»';return''}
function s9aNear(o,r){return o&&Math.hypot(me.x-o.x,me.z-o.z)<(r||2.4)}
function s9aAct(){const lb=s9aActLabel();if(!lb)return;
if(lb.startsWith('🧦')){s9aSockOn=true;s9aRebuildMe();tone(800,1200,.2,'sine',.05);s8cSay('🧦 Te pusiste las medias que te tejió tu abuela. ¡Calientitas!',2.6);return}
if(lb.startsWith('💬 Hablar')){s9aPh=1;return}
if(lb.startsWith('🚪 Salir')){s9aGoOut();return}
if(lb.startsWith('🍞 Comprar')){s9aBread=true;tone(700,900,.15,'sine',.05);s8cSay('🐒 Panadero: «Un pan dulce, ¿no? …Bonitas medias.» (Se le escapó una risita.)',3);s9aPh=2;return}
if(lb.startsWith('🚪 Entrar')){s9aGoIn();return}
if(lb.startsWith('🍞 Darle')){s9aPh=5;return}
if(lb.startsWith('👂')){s9aPh=7;return}
if(lb.startsWith('💬 «Déjenme')){const L=['🐒 Bully: «Uy, ¿o qué? ¿Me vas a pegar con tus medias?» jajaja','🐒 Bully: «¡Se enojó el de las medias!»','🐒 Bully: «Ya, ya… qué delicado.»'];s8cSay(L[(Math.random()*L.length)|0],2.6);s9aBul.forEach(q=>{q.mock=T+2})}}
function s9aGoOut(){s9aIn=false;me.x=s9aHomeDoor[0]+1;me.z=s9aHomeDoor[1];pyaw=0;flash=.2;if(s9aAbu)s9aAbu.B.g.visible=false}
function s9aGoIn(){s9aIn=true;me.x=S9A_HOME[0];me.z=S9A_HOME[1]+2.6;pyaw=Math.PI/2;flash=.2;if(s9aAbu){s9aAbu.B.g.visible=true;s9aAbu.x=S9A_HOME[0]-1.5;s9aAbu.z=S9A_HOME[1]-1.5}}
function s9aRebuildMe(){const old=s9aMe;let col='#52b43a',sock=s9aSockOn?'blanco':'';try{col=vrCol();const s2=vrSock();if(s9aSockOn&&s2)sock=s2}catch(e){}if(old){try{sc.remove(old.B.g)}catch(e){}}s9aMe=s9aMon(col,me.x,me.z,{},sock);s9aMe.sock=sock}
/* ---------- update ---------- */
function s9aUpd(dt){if(!s9a||!me||!s9aG)return;const n=s9aNight;
const c=new THREE.Color('#9ac8f0').lerp(new THREE.Color('#0a0e1c'),n);sc.fog.color.copy(c);sc.background.copy(c);sc.fog.near=20;sc.fog.far=s9aIn?40:90;amb.intensity=s9aIn?.75:(1-n*.75);try{moon.visible=false}catch(e){}
const S=s9aL;if(S.SUN)S.SUN.intensity=1.1*(1-n);if(S.LN)S.LN.intensity=n*1.2;S.LI&&(S.LI.visible=s9aIn);if(s9aBuildO){s9aBuildO.st.forEach(s=>s.visible=n>.5);s9aBuildO.lamps.forEach(l=>l.material.color.set(n>.4?'#ffd080':'#d8d0c0'));try{s9aBuildO.win.material.color.set(n>.5?'#101830':'#9ac0e8')}catch(e){}}
// tu cuerpo con piernas
if(s9aMe){s9aMe.B.g.visible=!(typeof vrOn!=='undefined'&&vrOn&&vrMode==='legs');try{if(!s9aOldM.length)me.g.traverse(o=>{if(o!==me.g&&(o.isMesh||o.isGroup)&&o.visible)s9aOldM.push(o)});s9aOldM.forEach(o=>o.visible=false)}catch(e){}s9aMe.x=me.x;s9aMe.z=me.z;s9aMe.yaw=pyaw;s9aMe.B.g.position.set(me.x,0,me.z);s9aMe.B.g.rotation.y=pyaw;vrBodyPose(s9aMe.B,{hands:null,headH:1.62,wx:me.x,wz:me.z,dt,showHead:!pov})}
// gente de la ciudad
s9aNpc.forEach(o=>{if(!s9aGo||n>.6){o.B.g.visible=n<.6;s9aPose(o,dt);return}if(T>o.wait){if(s9aWalkTo(o,o.tx,o.tz,dt)){o.wait=T+1+Math.random()*4;const a=Math.random()*6.283,r=6+Math.random()*18;o.tx=TX18+Math.cos(a)*r;o.tz=Math.sin(a)*r}}s9aPose(o,dt)});
// bullies: te siguen y se burlan
s9aBul.forEach((o,i)=>{if(!o.B.g.visible){return}const d=Math.hypot(me.x-o.x,me.z-o.z);if(o.stun&&T<o.stun){if(o.B.hd)o.B.hd.rotation.z=Math.sin(T*25)*.25;s9aPose(o,dt);return}if(o.fled){if(T<o.runE)s9aWalkTo(o,o.tx,o.tz,dt,4.5);else if(d<5){const a=Math.atan2(o.z-me.z,o.x-me.x);s9aWalkTo(o,o.x+Math.cos(a)*3,o.z+Math.sin(a)*3,dt,3)}if(o.B.hd)o.B.hd.rotation.z=0;s9aPose(o,dt);return}if(s9aGo&&!s9aIn&&s9aPh>=1&&s9aPh<=4&&d<12&&d>2.2){s9aWalkTo(o,me.x-Math.cos(i*2.1)*2,me.z-Math.sin(i*2.1)*2,dt,me&&d>6?3.6:2.4)}else if(!s9aIn&&d<12)o.yaw=Math.atan2(-(me.z-o.z),me.x-o.x);
 if(o.mock&&T<o.mock&&o.B.hd)o.B.hd.rotation.z=Math.sin(T*18)*.12;else if(o.B.hd)o.B.hd.rotation.z=0;s9aPose(o,dt)});
if(s9aGo&&!s9aIn&&s9aPh>=1&&s9aPh<=4&&s9aSockOn&&T>s9aTease&&s9aBul.some(o=>o.B.g.visible&&!o.fled&&Math.hypot(me.x-o.x,me.z-o.z)<4)){s9aTease=T+7+Math.random()*4;const L=['🐒 Bully: «¡Miren! ¡El de las MEDIAS!» jajaja','🐒 Bully: «¿Te las tejió tu abuelita? ¡Qué tierno!» jajaja','🐒 Bully: «¿Vas a una fiesta de pijamas o qué?»','🐒 Bully: «Oye, se te ven las medias desde la otra calle.» jajaja','🐒 Bully: «Medias de colores… ¡con razón nadie te junta!»'];s8cSay(L[(Math.random()*L.length)|0],3);s9aBul.forEach(q=>{if(!q.fled)q.mock=T+2.4});try{noise(.25,.06,2600)}catch(e){}}
[s9aAbu,s9aVen,s9aAlc].forEach(o=>{if(o&&o.B.g.visible)s9aPose(o,dt)});if(s9aAlc&&s9aAlc.B.g.visible)s9aAlc.B.g.position.y=s9aAlc.fy||0;
if(s9aEyes&&s9aEyes.visible){s9aEyes.position.y=-.02+Math.sin(T*2)*.01;s9aEyes.children.forEach(e=>e.scale.y=Math.sin(T*1.3)>.9?.05:.4)}
if(!s9aGo||cineCam||over)return;
if(s9aPh===2&&!s9aIn&&Math.hypot(me.x-TX18,me.z+3)<7)s9aPh=3}
let s9aBuildO=null;
function s9aClean(){s9a=false;s9aGo=false;try{s7cStop()}catch(e){}s9aHid.forEach(o=>o.visible=true);s9aHid=[];try{pov=s9aPov0}catch(e){}[s9aMe,s9aAbu,s9aVen,s9aAlc,...s9aNpc,...s9aBul].forEach(o=>{if(o)try{sc.remove(o.B.g)}catch(e){}});s9aMe=s9aAbu=s9aVen=s9aAlc=null;s9aNpc=[];s9aBul=[];if(s9aG)s9aG.visible=false;['SUN','LN','LI'].forEach(k=>{if(s9aL[k])s9aL[k].visible=false});try{s9aOldM.forEach(o=>o.visible=true)}catch(e){}s9aOldM=[];s9aIn=false;s9aNight=0}
function s9aBpm(){return 64}
function s9aMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
/* ---------- el capítulo ---------- */
async function gameS9a(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',S9A_HOME[0],S9A_HOME[1],'mk');me.mode='none';pyaw=Math.PI/2;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=73;try{localStorage.setItem('mm_cap',73)}catch(e){}capBtn();s9a=true;s9aGo=false;s9aPh=0;s9aIn=true;s9aNight=0;s9aSockOn=false;s9aBread=false;s9aTease=0;crouch=false;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-2;s9aPov0=pov;try{setFov()}catch(e){}
CAP.textContent='Despertando en la ciudad…';await sleep(.05);
if(!s9aG){s9aBuildO=s9aBuild();s9aG=s9aBuildO.G;const S=s9aL;S.SUN=new THREE.DirectionalLight('#fff4e0',1.1);S.SUN.position.set(TX18+30,50,20);sc.add(S.SUN);S.LN=new THREE.PointLight('#ffd080',0,40,1.4);S.LN.position.set(TX18,4,0);sc.add(S.LN);S.LI=new THREE.PointLight('#ffe0b0',1.1,14,1.6);S.LI.position.set(S9A_HOME[0],2.8,S9A_HOME[1]);sc.add(S.LI)}
s9aG.visible=true;['SUN','LN','LI'].forEach(k=>s9aL[k].visible=true);if(s9aEyes)s9aEyes.visible=false;
s9aHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight||o.isDirectionalLight)&&o.visible&&!Object.values(s9aL).includes(o)){let p=o,mine=false;while(p){if(p===s9aG){mine=true;break}p=p.parent}if(!mine){o.visible=false;s9aHid.push(o)}}});
// los personajes (todos con piernas)
s9aOldM=[];s9aRebuildMe();
s9aAbu=s9aMon('#9a9a9a',S9A_HOME[0]-1.5,S9A_HOME[1]-1.5,{serious:true});s9aHat(s9aAbu,'glasses');s9aHat(s9aAbu,'scarf');s9aAbu.yaw=0;
s9aVen=s9aMon('#c08a4a',TX18+8.2,-3.4,{serious:true});s9aHat(s9aVen,'cap');s9aVen.yaw=Math.PI;
s9aAlc=s9aMon('#7a6a5a',TX18,-8.4,{serious:true,mean:true});s9aHat(s9aAlc,'top');s9aAlc.fy=4.75;s9aAlc.yaw=-Math.PI/2;
const COLS=['#8a6a4a','#6a7a5a','#7a5a6a','#5a6a8a','#a08060','#6a6a6a','#8a7a4a','#4a6a6a'];s9aNpc=[];for(let i=0;i<10;i++){const a=Math.random()*6.283,r=6+Math.random()*16;let x=TX18+Math.cos(a)*r,z=Math.sin(a)*r;if(!s9aOK(x,z)){x=TX18+(i-5)*2;z=i%2?4:-5}const o=s9aMon(COLS[i%8],x,z,{serious:true});o.tx=x;o.tz=z;if(i%4===0)s9aHat(o,'cap');s9aNpc.push(o)}
s9aBul=[s9aMon('#5a6a4a',TX18-3,5,{serious:true,mean:true}),s9aMon('#6a4a4a',TX18-4,6,{serious:true,mean:true}),s9aMon('#4a4a5a',TX18-2,6.5,{serious:true,mean:true})];s9aHat(s9aBul[0],'cap');
me.x=me.lx=S9A_HOME[0]+1.5;me.z=me.lz=S9A_HOME[1]-2;pyaw=Math.PI;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🏙 TEMPORADA 9 · LA CIUDAD DE LOS MONOS';await sleep(2.6);CAP.textContent='CAPÍTULO 1: LA CIUDAD ESCONDIDA';await sleep(2.4);CAP.className='';CAP.textContent='';
cineCam=dt=>{handsG.visible=false;V1.set(S9A_HOME[0]+2.6,1.9,S9A_HOME[1]+2.4);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(S9A_HOME[0]-1,1.2,S9A_HOME[1]-1.2)};skipOn();await fadeTo(0,1.2);
if(!await s8cLines(['Esta es otra historia. La de un mono que nunca había visto un monstruo.','Vivía en una ciudad escondida detrás de una muralla gigante… con su abuela.','🐒 Abuela: «¡Buenos días, mijo! Ponte las medias que te tejí, que afuera hace frío.»'],3.3)){skipOff();return}skipOff();cineCam=null;
s9aGo=true;obj('🧦 Ponte las medias (en la mesa del estambre)');
await until(()=>over||s9aSockOn);if(over)return;obj('💬 Habla con tu abuela');
await until(()=>over||s9aPh===1);if(over)return;
s9aGo=false;cineCam=dt=>{handsG.visible=false;V1.set(S9A_HOME[0]+1.2,1.8,S9A_HOME[1]+1.2);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(s9aAbu.x,1.5,s9aAbu.z)};s9aAbu.yaw=Math.atan2(-(me.z-s9aAbu.z),me.x-s9aAbu.x);skipOn();
await s8cLines(['🐒 Abuela: «¡Qué bien se te ven! Las tejí con el mismo estambre que las de tu abuelo.»','🐒 Abuela: «Ve al mercado por un pan dulce. Y regresa antes de que oscurezca, ¿eh?»','🐒 Abuela: «Ya sabes la regla: nadie sale después de las 10.»'],3.2);skipOff();if(over)return;cineCam=null;
s9aGo=true;obj('🚪 Sal de la casa y ve al MERCADO (junto a la plaza)');
await until(()=>over||!s9aIn);if(over)return;s8cSay('La ciudad estaba llena de monos… todos muy serios.',2.6);obj('🍞 Ve al mercado de la plaza y compra pan');
await until(()=>over||s9aPh===2);if(over)return;obj('🛕 Ve a la plaza: va a hablar el alcalde');s8cSay('🔔 ¡DONG! ¡DONG! La campana de la torre llama a todos a la plaza.',2.8);
s9aNpc.forEach((o,i)=>{const a=i/s9aNpc.length*Math.PI+Math.PI*.1;o.tx=TX18+Math.cos(a)*6.5;o.tz=-1.5+Math.sin(a)*3;o.wait=0});
await until(()=>over||s9aPh===3);if(over)return;
/* el alcalde */
s9aGo=false;s9aNpc.forEach(o=>{o.yaw=Math.atan2(-(-8.4-o.z),TX18-o.x)});cineCam=dt=>{handsG.visible=false;V1.set(TX18+1.5,2.2,2.5);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX18,5.6,-8.4)};skipOn();
await s8cLines(['🎩 Alcalde: «¡Ciudadanos! Nuestra ciudad es el lugar más seguro del mundo.»','🎩 Alcalde: «Afuera de la muralla solo hay monstruos. Aquí adentro… estamos a salvo.»','🎩 Alcalde: «Les recuerdo la regla más importante: NADIE sale después de las 10.»','🎩 Alcalde: «Y una noticia: esta semana el señor Pepe… se fue de VIAJE. Le deseamos lo mejor.»','🐒 Una señora susurró: «¿De viaje? Es el tercero este mes…»','🎩 El alcalde te miró… y sonrió raro.'],3.3);skipOff();if(over)return;
s9aNpc.forEach(o=>{o.wait=0;o.tx=o.x;o.tz=o.z});cineCam=null;s9aPh=4;s9aGo=true;obj('🏠 Regresa a tu casa (la de la puerta naranja)');s8cSay('🐒 Bully: «¡Corre a tu casa, el de las medias, que te va a regañar tu abuelita!» jajaja',3);
await until(()=>over||(s9aIn&&s9aPh===4));if(over)return;obj('🍞 Dale el pan a tu abuela');
await until(()=>over||s9aPh===5);if(over)return;
/* la abuela y las medias */
s9aGo=false;cineCam=dt=>{handsG.visible=false;V1.set(S9A_HOME[0]+1,1.8,S9A_HOME[1]+.8);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(s9aAbu.x,1.5,s9aAbu.z)};skipOn();
await s8cLines(['🐒 Abuela: «¡Gracias, mijo!» …«¿Qué pasó? Traes cara de tristeza.»','Le contaste que se burlaron de tus medias… otra vez.','🐒 Abuela: «Mira… tu abuelo también usaba medias tejidas. Y era el mono más valiente de esta ciudad.»','🐒 Abuela: «Él fue el único que se atrevió a preguntar qué había DEBAJO de las calles.»','🐒 Abuela: «…Y un día ya no regresó. Dijeron que se fue de viaje.»','Tu abuela miró la foto del abuelo y no dijo nada más.'],3.4);skipOff();if(over)return;
/* la noche */
await fadeTo(1,1);if(over)return;s9aNight=1;s9aNpc.forEach(o=>o.B.g.visible=false);s9aBul.forEach(o=>o.B.g.visible=false);s9aAlc.B.g.visible=false;s9aVen.B.g.visible=false;s9aAbu.x=S9A_HOME[0]+2.6;s9aAbu.z=S9A_HOME[1]-2.6;s9aAbu.B.g.visible=false;me.x=S9A_HOME[0]+1;me.z=S9A_HOME[1];
CAP.className='furia';CAP.textContent='🕙 10:47 de la noche';await sleep(1.8);CAP.className='';await fadeTo(0,1);if(over)return;
s8cSay('No podías dormir… y entonces lo escuchaste: «scrrrch… scrrrch…» afuera, en la calle.',3.4);obj('👂 Asómate por la ventana');s9aPh=6;cineCam=null;s9aGo=true;try{noise(1.2,.12,500)}catch(e){}
await until(()=>over||s9aPh===7);if(over)return;
/* la coladera */
s9aGo=false;s9aEyes.visible=true;const gx=TX18-7.5,gz=3.75;cineCam=dt=>{handsG.visible=false;V1.set(gx+2.2,3,gz+3.2);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(gx,0,gz)};skipOn();
await s8cLines(['Por la ventana se veía la calle vacía… y la coladera de enfrente.','«scrrrch… scrrrch…» Algo estaba rascando la rejilla. DESDE ABAJO.'],3.2);if(over)return;try{noise(.8,.2,400)}catch(e){}shake=.4;
CAP.className='furia';CAP.textContent='👁 👁';await sleep(2);CAP.className='';if(over)return;
await s8cLines(['Dos ojos amarillos te miraban desde la oscuridad del drenaje.','Y luego… se apagaron.'],3.2);skipOff();if(over)return;
unlock('s9_1');await fadeTo(1,1);cineCam=null;s9aClean();await fadeTo(0,.3);
showMenu('🏙 TEMPORADA 9 · CAPÍTULO 1','LA CIUDAD ESCONDIDA\nUna historia nueva: la de un mono que nunca había visto un monstruo.\nVives con tu abuela en una ciudad amurallada. Te pusiste las medias que te tejió… y los bullies no dejaron de burlarse.\nEl alcalde dijo que el señor Pepe "se fue de viaje". Es el tercero este mes.\nTu abuela te contó que tu abuelo preguntó qué había debajo de las calles… y nunca regresó.\nEsa noche, desde la coladera, dos ojos amarillos te miraron.\nContinuará: Temporada 9 · Capítulo 2.','Jugar otra vez',null)}
