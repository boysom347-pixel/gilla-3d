/* ---------- 🐒 MONO VR: modelo nuevo de cuerpo completo (piernas, brazos con codos, cola) ---------- */
function vrbMat(c){try{if(typeof FM==='function')return FM(c)}catch(e){}return new THREE.MeshStandardMaterial({color:c,roughness:.9})}
function vrbLink(m,a,b){const d=new THREE.Vector3().subVectors(b,a),L=d.length()||1e-6;m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.multiplyScalar(1/L))}
const VR_SOCKS=[['','Sin medias'],['blanco','Blancas'],['negro','Negras'],['rosa','Rosas'],['rayas','Rayadas']];
function vrbSockMat(t){if(t==='rayas'){try{const c=document.createElement('canvas');c.width=16;c.height=64;const x=c.getContext('2d');for(let i=0;i<8;i++){x.fillStyle=i%2?'#ffffff':'#ff7eb6';x.fillRect(0,i*8,16,8)}const tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(1,2);return new THREE.MeshStandardMaterial({map:tx,roughness:.85})}catch(e){}return new THREE.MeshStandardMaterial({color:'#ff9fc8',roughness:.85})}return new THREE.MeshStandardMaterial({color:t==='negro'?'#1e1e22':t==='rosa'?'#ff8fc0':'#f4f4f6',roughness:.85})}
function mkVRBody(col,sock,opt){col=col||'#52b43a';sock=sock||'';opt=opt||{};const SER=!!opt.serious;const g=new THREE.Group();const F=vrbMat(col),GF=vrbMat('#c6c9cf'),DK=new THREE.MeshStandardMaterial({color:'#2e2a28',roughness:.8});
const S=(r,m,x,y,z,sx,sy,sz,p)=>{const q=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),m);q.position.set(x,y,z);q.scale.set(sx||1,sy||1,sz||1);(p||g).add(q);return q};
const C=(r1,r2,m,p)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,1,14),m);(p||g).add(q);return q};
const up=new THREE.Group();g.add(up);// parte de arriba (se baja si te agachas)
// cadera y torso
S(.2,F,0,.95,0,1,.75,1.25,up);const tor=new THREE.Group();tor.position.y=.95;up.add(tor);
S(.22,F,0,.26,0,.9,1.25,1.15,tor);S(.25,F,.01,.48,0,.85,.75,1.3,tor);S(.21,GF,.155,.22,0,.46,1.15,.95,tor);// pecho, hombros, panza
[-1,1].forEach(k=>S(.11,F,0,.5,k*.25,1,1,1,tor));
// cola en forma de signo de interrogación
{const P=[[-.17,.05,0],[-.27,0,0],[-.37,.02,.01],[-.45,.1,.02],[-.5,.22,.02],[-.5,.35,.01],[-.45,.45,0],[-.37,.48,0],[-.31,.43,0]].map(q=>new THREE.Vector3(...q));for(let i=1;i<P.length;i++){const r=.05-i*.004;const q=C(r,r,F,tor);vrbLink(q,P[i-1],P[i]);S(r,F,P[i].x,P[i].y,P[i].z,1,1,1,tor)}}
// cuello y cabeza tierna
const neck=C(.07,.08,F,tor);vrbLink(neck,new THREE.Vector3(0,.55,0),new THREE.Vector3(.02,.68,0));
const hd=new THREE.Group();hd.position.set(.03,.84,0);tor.add(hd);S(.2,F,0,0,0,1,1,1,hd);
if(!SER){[-1,1].forEach(k=>{S(.1,GF,.13,.02,k*.065,.5,.78,.8,hd);S(.11,GF,-.01,.03,k*.205,.5,1,.34,hd);S(.06,new THREE.MeshStandardMaterial({color:'#8b8f96'}),.0,.03,k*.225,.35,.75,.22,hd);
 S(.058,new THREE.MeshBasicMaterial({color:'#f8f9fb'}),.19,.03,k*.085,.55,1.12,1,hd);S(.044,new THREE.MeshBasicMaterial({color:'#3a2414'}),.215,.025,k*.085,.5,1.08,1,hd);S(.026,new THREE.MeshBasicMaterial({color:'#050505'}),.232,.025,k*.085,.45,1.05,1,hd);
 S(.013,new THREE.MeshBasicMaterial({color:'#ffffff'}),.243,.045,k*.074,1,1,1,hd);S(.006,new THREE.MeshBasicMaterial({color:'#ffffff'}),.243,.008,k*.096,1,1,1,hd);S(.038,new THREE.MeshBasicMaterial({color:'#ff8fa8'}),.205,-.065,k*.135,.22,.6,1,hd);S(.01,DK,.235,-.035,k*.02,1,1,1,hd)});
S(.12,GF,.13,-.05,0,.52,.6,1.05,hd);S(.075,GF,.19,-.07,0,.7,.62,1.15,hd);S(.1,F,.12,.1,0,.5,.3,1.45,hd);// cara, trompita, ceja
[-1,1].forEach(k=>{const a=new THREE.Mesh(new THREE.TorusGeometry(.02,.0055,6,12,Math.PI),new THREE.MeshBasicMaterial({color:'#2c2c30'}));a.position.set(.25,-.075,k*.02);a.rotation.set(0,Math.PI/2,Math.PI);hd.add(a)});
}else{[-1,1].forEach(k=>{S(.1,GF,.13,.02,k*.065,.5,.72,.8,hd);S(.11,GF,-.01,.03,k*.205,.5,1,.34,hd);S(.06,new THREE.MeshStandardMaterial({color:'#8b8f96'}),.0,.03,k*.225,.35,.75,.22,hd);
 S(.036,new THREE.MeshBasicMaterial({color:'#e8e4da'}),.205,.02,k*.08,.5,.8,1,hd);S(.022,new THREE.MeshBasicMaterial({color:'#120a06'}),.226,.018,k*.08,.5,.9,1,hd);
 const br=new THREE.Mesh(new THREE.BoxGeometry(.03,.022,.075),DK);br.position.set(.215,.07,k*.082);br.rotation.x=k*(opt.mean?.45:.25);hd.add(br);S(.01,DK,.235,-.035,k*.02,1,1,1,hd)});
S(.12,GF,.13,-.05,0,.52,.6,1.05,hd);S(.085,GF,.19,-.07,0,.75,.62,1.2,hd);S(.11,F,.12,.11,0,.55,.32,1.5,hd);
const mo=new THREE.Mesh(new THREE.BoxGeometry(.012,.01,.07),new THREE.MeshBasicMaterial({color:'#2c2c30'}));mo.position.set(.262,-.095,0);if(opt.mean)mo.rotation.x=.25;hd.add(mo);
}
// brazos (hombro → codo → mano) con manos de mono
const arms=[-1,1].map(k=>{const u=C(.07,.06,F,up),f=C(.06,.05,F,up),el=S(.065,F,0,0,0,1,1,1,up);const hand=new THREE.Group();up.add(hand);S(.07,GF,0,0,0,1.1,.7,1,hand);
 for(let j=0;j<4;j++){const fg=new THREE.Mesh(new THREE.CylinderGeometry(.017,.014,.08,6),GF);fg.position.set(.07,-.02,(j-1.5)*.03);fg.rotation.z=-1.2;hand.add(fg)}const th=new THREE.Mesh(new THREE.CylinderGeometry(.018,.015,.06,6),GF);th.position.set(.03,-.01,-k*.06);th.rotation.x=k*.9;hand.add(th);return{u,f,el,hand,k}});
// piernas largas (cadera → rodilla → tobillo) con muslos gruesos y pies
const legs=[-1,1].map(k=>{const th=C(.12,.085,F,g),sh=C(.085,.06,F,g),kn=S(.09,F,0,0,0,1,1,1,g),hp=S(.13,F,0,0,0,1,1,1,up);const ft=new THREE.Group();g.add(ft);const fm=new THREE.Mesh(new THREE.SphereGeometry(.08,12,8),GF);fm.scale.set(1.9,.55,1.05);fm.position.set(.07,-.03,0);ft.add(fm);
 for(let t=0;t<3;t++){const to=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),GF);to.position.set(.21,-.035,(t-1)*.038);ft.add(to)}let s1=null,s2=null,s3=null;if(sock){const SM=vrbSockMat(sock);s1=C(.128,.112,SM,g);s2=S(.098,SM,0,0,0,1,1,1,g);s3=C(.093,.067,SM,g);fm.material=SM;ft.children.forEach(q=>{q.material=SM});}return{th,sh,kn,hp,ft,k,s1,s2,s3}});
const B={g,up,tor,hd,arms,legs,ph:0,amp:0,lx:null,lz:null,col,sock,key:col+'|'+sock};g.userData.vrb=B;return B}
// IK de 2 huesos
function vrbIK(S,T,a,b,pole,E){const d0=T.distanceTo(S),d=Math.min(Math.max(d0,.05),a+b-.002);const dir=new THREE.Vector3().subVectors(T,S).normalize();const t=S.clone().addScaledVector(dir,d);T.copy(t);const al=(a*a-b*b+d*d)/(2*d),h=Math.sqrt(Math.max(0,a*a-al*al));const pp=pole.clone().addScaledVector(dir,-pole.dot(dir));if(pp.lengthSq()<1e-6)pp.set(0,-1,0);pp.normalize();E.copy(S).addScaledVector(dir,al).addScaledVector(pp,h);return E}
// pose: o={hands:[V3|null,V3|null] (local), headH, walkX,walkZ (posición mundo), dt, showHead}
function vrBodyPose(B,o){const dt=o.dt||1/60;if(B.lx===null){B.lx=o.wx||0;B.lz=o.wz||0}const d=Math.hypot((o.wx||0)-B.lx,(o.wz||0)-B.lz);B.lx=o.wx||0;B.lz=o.wz||0;const mv=d/dt>.3&&d<1.5;if(mv)B.ph+=d*4.2;B.amp+=((mv?1:0)-B.amp)*Math.min(1,dt*8);
// altura: si tu cabeza está más abajo, se doblan las rodillas
const hh=o.headH||1.62,hipY=Math.max(.45,Math.min(.95,.95-(1.62-hh)));B.up.position.y=hipY-.95;B.hd.visible=o.showHead!==false;
const bob=Math.abs(Math.sin(B.ph))*.03*B.amp;B.up.position.y+=bob;
// piernas
B.legs.forEach(L=>{const k=L.k,s=Math.sin(B.ph+(k>0?Math.PI:0)),cc=Math.cos(B.ph+(k>0?Math.PI:0));const H=new THREE.Vector3(0,hipY+bob-.04,k*.12);const F=new THREE.Vector3(s*.3*B.amp+.02,.08+Math.max(0,-cc)*.14*B.amp,k*.13);const E=new THREE.Vector3();vrbIK(H,F,.46,.44,new THREE.Vector3(1,0,0),E);
 L.hp.position.set(0,.95-.04,k*.12);vrbLink(L.th,H,E);L.kn.position.copy(E);vrbLink(L.sh,E,F);L.ft.position.copy(F);L.ft.rotation.z=-s*.25*B.amp;if(L.s1){vrbLink(L.s1,H.clone().lerp(E,.45),E);L.s2.position.copy(E);vrbLink(L.s3,E,F)}});
// brazos: a tus manos (VR) o columpiándose al caminar
B.arms.forEach((A,i)=>{const k=A.k;const Sh=new THREE.Vector3(0,1.45,k*.25);let T=o.hands&&o.hands[i]?o.hands[i].clone():null;if(T)T.y-=B.up.position.y;else{const s=Math.sin(B.ph+(k>0?0:Math.PI));T=new THREE.Vector3(s*.28*B.amp+.04,.88+Math.max(0,s)*.06*B.amp,k*.3)}
 const E=new THREE.Vector3();vrbIK(Sh,T,.31,.3,new THREE.Vector3(-.3,-1,k*.6),E);vrbLink(A.u,Sh,E);A.el.position.copy(E);vrbLink(A.f,E,T);A.hand.position.copy(T);const fd=new THREE.Vector3().subVectors(T,E).normalize();A.hand.quaternion.setFromUnitVectors(new THREE.Vector3(1,0,0),fd)})}
