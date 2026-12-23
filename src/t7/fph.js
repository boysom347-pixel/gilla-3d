/* ---------- manos de primera persona mejoradas ---------- */
var FPH=null,fphPunchT=-9,fphPunchK=1,fphLastP=null,fphSpd=0,fphCol='',fphSt={};
function fphMats(col){if(!FPH)return;if(fphCol===col)return;fphCol=col;const c=new THREE.Color(col),s=c.clone().lerp(new THREE.Color('#4a3428'),.62);
let ft=null,st=null;try{ft=furTex}catch(e){}try{st=skinTex}catch(e){}
FPH.fur.color.copy(c);FPH.fur.map=ft||null;FPH.fur.needsUpdate=true;FPH.fur2.color.copy(c.clone().multiplyScalar(.78));FPH.fur2.map=ft||null;FPH.fur2.needsUpdate=true;FPH.skin.color.copy(s);FPH.skin.map=st||null;FPH.skin.needsUpdate=true;FPH.nail.color.copy(s.clone().lerp(new THREE.Color('#d8c8b0'),.45))}
function fphBuild(){const fur=new THREE.MeshStandardMaterial({color:'#93a6bb',roughness:.95}),fur2=new THREE.MeshStandardMaterial({color:'#7a8a9a',roughness:.95}),skin=new THREE.MeshStandardMaterial({color:'#5a4436',roughness:.7}),nail=new THREE.MeshStandardMaterial({color:'#b8a890',roughness:.35});
FPH={fur,fur2,skin,nail,arms:[]};
const gArm=new THREE.CylinderGeometry(.095,.135,1,14,1,true),gTuft=new THREE.SphereGeometry(.03,7,5),gCuff=new THREE.SphereGeometry(.028,7,5),gPalm=new THREE.SphereGeometry(.1,14,10),gKn=new THREE.SphereGeometry(.026,8,6),gJ=new THREE.SphereGeometry(.021,8,6),gNail=new THREE.SphereGeometry(.016,6,4);
const gPh=[.07,.05,.04].map(L=>{const g=new THREE.CylinderGeometry(.019,.022,L,8);g.rotateX(Math.PI/2);g.translate(0,0,-L/2);return g});
[-1,1].forEach(k=>{const A={k};
// antebrazo
const FG=new THREE.Group();handsG.add(FG);const arm=new THREE.Mesh(gArm,fur);arm.position.y=.5;FG.add(arm);const cap=new THREE.Mesh(new THREE.SphereGeometry(.135,12,8),fur);FG.add(cap);
for(let i=0;i<48;i++){const pv=new THREE.Group(),a=i*2.4,y=.05+((i*.37)%1)*.88,r=.09+(1-y)*.036;pv.rotation.y=-a;pv.position.y=y;FG.add(pv);const t=new THREE.Mesh(gTuft,i%3?fur:fur2);t.position.x=r-.004;t.rotation.z=-.15;t.scale.set(.75,2.2,.75);pv.add(t)}
// mano
const HG=new THREE.Group();handsG.add(HG);const W=new THREE.Group();HG.add(W);
for(let i=0;i<14;i++){const pv=new THREE.Group(),a=i/14*6.283;pv.rotation.z=a;pv.position.z=.1;W.add(pv);const t=new THREE.Mesh(gCuff,i%2?fur:fur2);t.position.x=.085;t.scale.set(1,1,2.1);t.rotation.y=.3;pv.add(t)}
const palm=new THREE.Mesh(gPalm,skin);palm.scale.set(1,.42,1.05);palm.position.z=-.06;W.add(palm);
const back=new THREE.Mesh(new THREE.SphereGeometry(.1,12,8,0,Math.PI*2,0,Math.PI*.5),fur2);back.scale.set(.9,.25,.85);back.position.set(0,.03,-.03);W.add(back);
for(let i=0;i<6;i++){const t=new THREE.Mesh(gTuft,fur2);t.position.set((i%3-1)*.05,.045,-.01-Math.floor(i/3)*.05);t.scale.set(.6,.35,1.4);W.add(t)}
const fingers=[];for(let f=0;f<4;f++){const x=(f-1.5)*.044*k,base=new THREE.Group();base.position.set(x,0,-.15+Math.abs(f-1.5)*.012);W.add(base);const kn=new THREE.Mesh(gKn,skin);kn.position.y=.008;base.add(kn);
let par=base;const segs=[];const sc_=[.95,1,.97,.82][f];for(let s=0;s<3;s++){const j=new THREE.Group();if(s>0)j.position.z=-[.07,.05,.04][s-1]*sc_;par.add(j);const ph=new THREE.Mesh(gPh[s],skin);ph.scale.set(1,1,sc_);j.add(ph);const jt=new THREE.Mesh(gJ,skin);j.add(jt);if(s==2){const nl=new THREE.Mesh(gNail,nail);nl.scale.set(1,.45,1.4);nl.position.set(0,.012,-.03*sc_);j.add(nl)}segs.push(j);par=j}
fingers.push({base,segs,sp:(f-1.5)*.06})}
const tb=new THREE.Group();tb.position.set(-.085*k,-.01,-.06);W.add(tb);const tsegs=[];let tp=tb;for(let s=0;s<2;s++){const j=new THREE.Group();if(s>0)j.position.z=-.06;tp.add(j);const ph=new THREE.Mesh(gPh[s],skin);ph.scale.set(1.25,1.15,s?.9:1);j.add(ph);const jt=new THREE.Mesh(gJ,skin);jt.scale.setScalar(1.2);j.add(jt);if(s==1){const nl=new THREE.Mesh(gNail,nail);nl.scale.set(1.2,.45,1.4);nl.position.set(0,.014,-.035);j.add(nl)}tsegs.push(j);tp=j}
[FG,W].forEach(G=>G.traverse(m=>{if(m.isMesh)m.userData.bm=m.material}));A.FG=FG;A.HG=HG;A.W=W;A.palm=palm;A.arm=arm;A.fingers=fingers;A.tb=tb;A.tsegs=tsegs;A.w=new THREE.Vector3(k*.42,-.66,-.92);A.e=new THREE.Vector3(k*.72,-1.3,-.3);A.curl=.25;A.pitch=.1;A.roll=-k*.45;A.yaw=0;A.spread=.3;FPH.arms.push(A)})}
function fphTgt(H,hand){if(!FPH)try{fphBuild()}catch(e){return hand?H.hand:H.up}const A=FPH.arms[H.k<0?0:1];return hand?A.palm:A.arm}
function fphThreat(Q){let d=99;const chk=o=>{if(o&&o.active&&!o.dead&&o.g&&o.g.visible){const dd=Math.hypot(o.x-Q.x,o.z-Q.z);if(dd<d)d=dd}};try{chk(mon);chk(mon2);(horde||[]).forEach(chk);if(typeof s7tMon!=='undefined')s7tMon.forEach(m=>{if(!m.gone)chk(m.o)})}catch(e){}if(typeof s7tBoss!=='undefined'&&s7tBoss&&s7tBoss.on){const dd=Math.hypot(s7tBoss.x-Q.x,s7tBoss.z-Q.z);if(dd<d)d=dd}
if(typeof dsOn!=='undefined'&&dsOn&&dsMon&&dsP){const dd=Math.hypot(dsMon.x-dsP.x,dsMon.z-dsP.z);if(dd<d)d=dd}return d}
function fphUpd(dt){if(typeof handsG==='undefined')return;if(!FPH)fphBuild();
const inDs=typeof dsOn!=='undefined'&&dsOn&&dsCam;let Q=null,air=false,col='#93a6bb';
if(inDs){if(handsG.parent!==dsCam){dsCam.add(handsG)}if(dsSc&&dsCam.parent!==dsSc)dsSc.add(dsCam);const P=dsP;Q=P;handsG.visible=!!(dsStory&&pov&&P&&!(typeof dsBusy!=='undefined'&&dsBusy));air=P&&!P.gr;col=(me&&me.col)||col;}
else{if(handsG.parent!==cam)cam.add(handsG);Q=PL?PL():null;col=(Q&&Q.col)||col}
if(!handsG.visible||!Q)return;
// velocidad
const px=Q.x!=null?Q.x:0,pz=Q.z!=null?Q.z:0;if(fphLastP){const v=Math.hypot(px-fphLastP[0],pz-fphLastP[1])/Math.max(dt,.001);fphSpd+=(Math.min(v,20)-fphSpd)*Math.min(1,dt*6)}fphLastP=[px,pz];
fphMats(col);const stone=HA[0]&&HA[0].up.material&&HA[0].up.material.color&&FPH.fur.color&&HA[0].up.material.color.getHexString()!==new THREE.Color(col).getHexString()&&!!cineCam;
const run=fphSpd>5.2,walk=fphSpd>.6,thr=fphThreat(Q),fear=over?0:Math.max(0,Math.min(1,(8-thr)/6)),blk=typeof blockT!=='undefined'&&blockT>T&&Q===me,crch=(typeof agach!=='undefined'&&agach)||(typeof crouch!=='undefined'&&crouch);
const ph=T*(run?13:9.5),pt=T-fphPunchT,pun=pt>=0&&pt<.34;
FPH.arms.forEach((A,i)=>{const k=A.k,H=HA[i];const lost=Q.lost===k;A.FG.visible=A.HG.visible=!lost;if(H)H.st.visible=lost;if(lost)return;
const mat=stone&&H?H.up.material:null;[A.FG,A.W].forEach(G=>G.traverse(m=>{if(m.isMesh&&m.userData.bm&&m.userData.bm!==FPH.skin&&m.userData.bm!==FPH.nail)m.material=mat||m.userData.bm}));
// pose objetivo
const sw=Math.sin(ph+(k>0?Math.PI:0)),amp=run?1.8:walk?1:0,br=Math.sin(T*1.8+i)*.012;
let wx=k*.42,wy=-.66+br,wz=-.92,curl=.3,pitch=.42,roll=-k*.5,yaw=k*.3,spread=.3;
wy+=Math.max(0,sw)*.1*amp;wz+=sw*.13*amp;wx+=-sw*.03*amp*k;if(run){curl=.8;pitch=.5}
if(fear>0){wy+=.1*fear;wx-=k*.08*fear;curl=curl*(1-fear)+.62*fear;wx+=Math.sin(T*47+i*2)*.012*fear;wy+=Math.sin(T*53+i)*.012*fear;pitch+=.25*fear}
if(crch)wy-=.08;
if(air){wx=k*.56;wy=-.36;wz=-.86;curl=.05;spread=.75;pitch=.75;roll=-k*.2}
if(blk){wx=-k*.1;wy=-.28;wz=-.72;curl=.05;pitch=1.35;roll=-k*.1;spread=.5;yaw=-k*.4}
if(pun){const hk=fphPunchK;if(k===hk){const e=pt<.11?pt/.11:1-(pt-.11)/.23;wx=k*(.42-.3*e);wy=-.62+.26*e;wz=-.92-.48*e;curl=1.25;pitch=.15;roll=-k*(.45-.35*e);yaw=k*.1*e}else{wz+=.12;wy-=.04;curl=Math.max(curl,.9)}}
const fast=pun||blk?22:air?10:9;const f=Math.min(1,dt*fast);A.w.lerp(V1.set(wx,wy,wz),f);A.curl+=(curl-A.curl)*Math.min(1,dt*(pun?28:10));A.pitch+=(pitch-A.pitch)*f;A.roll+=(roll-A.roll)*f;A.yaw+=(yaw-A.yaw)*f;A.spread+=(spread-A.spread)*f;
// codo
A.e.set(k*.74+(A.w.x-k*.42)*.35,-1.32+(A.w.y+.66)*.4,-.3+(A.w.z+.92)*.45);
// antebrazo: del codo a la muñeca (un poco antes)
V2.copy(A.w).sub(A.e);const L=V2.length()||.01;V2.multiplyScalar(1/L);A.FG.position.copy(A.e);A.FG.quaternion.setFromUnitVectors(UP,V2);A.FG.scale.set(1,L*.94,1);
// mano
A.HG.position.copy(A.w);A.HG.rotation.set(0,0,0);A.HG.rotation.order='YXZ';A.HG.rotation.y=A.yaw;A.HG.rotation.x=A.pitch;A.HG.rotation.z=A.roll;
const c=A.curl;A.fingers.forEach((F,j)=>{F.base.rotation.y=-F.sp*A.spread*k;F.segs[0].rotation.x=-c*1.1-(fear>0?Math.sin(T*40+j)*.05*fear:0);F.segs[1].rotation.x=-c*1.35;F.segs[2].rotation.x=-c*.9});
A.tb.rotation.set(-c*.4,k*(.9-c*.5),k*(.3+c*.6));A.tsegs[1].rotation.x=-c*.9;
const sm=mat||FPH.skin;A.W.traverse(m=>{if(m.isMesh&&(m.userData.bm===FPH.skin||m.userData.bm===FPH.nail))m.material=mat||m.userData.bm})})}
function fphPunch(){fphPunchK=-fphPunchK;fphPunchT=T}
