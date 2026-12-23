/* ---------- LA TIENDA · EL INQUILINO: se asoma por las vitrinas ---------- */
// si lo miras se esconde de golpe; si lo ignoras se asoma más y más… hasta que rompe el vidrio
var s8iMarks=[],s8iCrk=0,s8iM=null,s8iSt=0,s8iS=null,s8iT=0,s8iNext=0,s8iGlass=null,s8iShards=[],s8iChaseT=0,s8iSeenN=0,s8iHitT=0;
function mkInquilino(){const g=new THREE.Group();
const SK=new THREE.MeshStandardMaterial({color:'#3a3438',roughness:.85}),SK2=new THREE.MeshStandardMaterial({color:'#2a2428',roughness:.9}),EYE=new THREE.MeshBasicMaterial({color:'#f4f0d8'}),PUP=new THREE.MeshBasicMaterial({color:'#000'}),TOOTH=new THREE.MeshStandardMaterial({color:'#d8d0b0',roughness:.4}),GUM=new THREE.MeshStandardMaterial({color:'#3a0a10',roughness:.4}),NAIL=new THREE.MeshStandardMaterial({color:'#141012',roughness:.3});
const add=(geo,m,x,y,z,sx,sy,sz,p)=>{const q=new THREE.Mesh(geo,m);q.position.set(x,y,z);q.scale.set(sx||1,sy||1,sz||1);(p||g).add(q);return q};
// cuerpo enorme y jorobado
const body=new THREE.Group();g.add(body);add(new THREE.SphereGeometry(.9,18,14),SK,0,2.1,-.2,1,1.15,.85,body);add(new THREE.SphereGeometry(.7,16,12),SK2,0,2.85,-.45,1.25,.75,.9,body);add(new THREE.SphereGeometry(.6,14,10),SK2,0,1.2,-.1,1,.8,.8,body);
for(let i=0;i<7;i++)add(new THREE.ConeGeometry(.09,.35,6),SK2,(i-3)*.18,3.1-Math.abs(i-3)*.06,-.9,1,1,1,body).rotation.x=-.9;
// piernas cortas y gruesas
[-1,1].forEach(k=>{add(new THREE.CylinderGeometry(.26,.2,1,10),SK2,k*.45,.55,0,1,1,1,body);add(new THREE.BoxGeometry(.45,.18,.7),SK2,k*.45,.06,.15,1,1,1,body)});
// cabeza ancha con ojos enormes y sonrisa de dientes planos
const head=new THREE.Group();head.position.set(0,3.05,.35);g.add(head);add(new THREE.SphereGeometry(.62,20,16),SK,0,0,0,1.25,.95,.95,head);
const eyes=[];[-1,1].forEach(k=>{add(new THREE.SphereGeometry(.2,14,10),EYE,k*.3,.12,.48,1,1.15,.6,head);const p=add(new THREE.SphereGeometry(.055,8,6),PUP,k*.3,.1,.6,1,1,1,head);eyes.push(p)});
add(new THREE.SphereGeometry(.45,16,10,0,Math.PI*2,Math.PI*.55,Math.PI*.3),GUM,0,-.12,.18,1.3,1,1.1,head);
for(let i=0;i<16;i++){const a=(i/15-.5)*2.1;add(new THREE.BoxGeometry(.075,.13,.04),TOOTH,Math.sin(a)*.5,-.25,.43+Math.cos(a)*.08-.08,1,1,1,head).rotation.y=a;add(new THREE.BoxGeometry(.07,.11,.04),TOOTH,Math.sin(a)*.47,-.42,.4+Math.cos(a)*.07-.08,1,1,1,head).rotation.y=a}
// brazos larguísimos con manos gigantes de 5 dedos
const arms=[-1,1].map(k=>{const A=new THREE.Group();A.position.set(k*.95,2.75,0);g.add(A);add(new THREE.SphereGeometry(.28,10,8),SK,0,0,0,1,1,1,A);add(new THREE.CylinderGeometry(.17,.13,1.3,10),SK2,0,-.65,0,1,1,1,A);const el=new THREE.Group();el.position.y=-1.3;A.add(el);add(new THREE.SphereGeometry(.16,10,8),SK,0,0,0,1,1,1,el);add(new THREE.CylinderGeometry(.13,.11,1.2,10),SK2,0,-.6,0,1,1,1,el);
const H=new THREE.Group();H.position.y=-1.25;el.add(H);add(new THREE.BoxGeometry(.42,.42,.14),SK,0,-.12,0,1,1,1,H);for(let f=0;f<5;f++){const F=new THREE.Group();const th=f===0;F.position.set(th?-k*.24:(f-2.5)*.1,th?-.05:-.32,0);F.rotation.z=th?k*.9:(f-2.5)*.06;H.add(F);let y=0;for(let s=0;s<3;s++){add(new THREE.CylinderGeometry(.045,.04,.2,6),SK2,0,y-.1,0,1,1,1,F);y-=.2}add(new THREE.ConeGeometry(.04,.12,5),NAIL,0,y-.05,0,1,1,1,F).rotation.x=Math.PI}
return{A,el,H}});
g.userData={head,arms,eyes,body};g.visible=false;return g}
function s8iReset(){if(s8iM){try{sc.remove(s8iM)}catch(e){}}s8iM=null;s8iGlassOff();s8iShards.forEach(q=>{try{sc.remove(q.m)}catch(e){}});s8iShards=[];s8iMarks.forEach(o=>{try{sc.remove(o.G)}catch(e){}});s8iMarks=[];s8iSt=0;s8iS=null;s8iNext=T+45;s8iSeenN=0}
function s8iGlassOff(){s8iCrk=0;if(s8iGlass){try{sc.remove(s8iGlass)}catch(e){}s8iGlass=null}}
function s8iPos(S,v,du){const u=(S.u0+S.u1)/2+(du||0);const p=s8bUV2(S,u,v);return[TX11+p[0],p[1]]}
function s8iFace(S){return Math.atan2(Math.cos(S.ry),-Math.sin(S.ry))}
function s8iPick(){const c=[];for(const S of s8bStores){if(S.f!==s8bFl||S.type==='seg')continue;if(S.u1-S.u0<6)continue;const p=s8iPos(S,0);const d=Math.hypot(p[0]-me.x,p[1]-me.z);if(d<9||d>26)continue;const q=s8iPos(S,4);if(Math.hypot(q[0]-me.x,q[1]-me.z)<d)continue;c.push(S)}return c.length?c[(Math.random()*c.length)|0]:null}
function s8iShow(st){const S=s8iS,M=s8iM,U=M.userData;const v=st===1?3.4:st===2?1.7:1.05;const p=s8iPos(S,v);M.position.set(p[0],S.f*S8B_FH,p[1]);M.rotation.set(0,s8iFace(S)-Math.PI/2,0);M.visible=true;M.scale.setScalar(st===1?.95:1);
// sombra: todo oscuro y sin ojos · mano: un brazo arriba pegado al vidrio · cara: pegada al vidrio
const dark=st===1;U.eyes.forEach(e=>e.visible=!dark);U.head.position.z=st===3?.75:.35;U.head.rotation.set(st===3?.25:0,0,st===3?.35:0);
U.arms.forEach((a,i)=>{a.A.rotation.set(0,0,(i?-1:1)*.12);a.el.rotation.x=0});if(st>=2){const a=U.arms[0];a.A.rotation.set(-1.25,0,.25);a.el.rotation.x=-.9}if(st===3){const a=U.arms[1];a.A.rotation.set(-1.25,0,-.25);a.el.rotation.x=-.9}
M.traverse(o=>{if(o.isMesh&&o.material&&o.material.color&&!o.userData.c0){o.userData.c0=o.material.color.getHex()}});
if(!s8iGlass){const gl=new THREE.Mesh(new THREE.PlaneGeometry(4.2,3.6),new THREE.MeshStandardMaterial({color:'#a8c8d8',transparent:true,opacity:.28,metalness:.9,roughness:.05,side:THREE.DoubleSide,depthWrite:false}));const q=s8iPos(S,.25);gl.position.set(q[0],S.f*S8B_FH+1.9,q[1]);gl.rotation.y=S.ry;sc.add(gl);s8iGlass=gl}
if(st===1)s8iGlass.material.color.set('#506070');else s8iGlass.material.color.set('#a8c8d8');if(st===2)s8iCracks(4,.025);if(st===3)s8iCracks(9,.06);
try{if(st===2){tone(140,120,.12,'square',.05);setTimeout(()=>tone(140,120,.12,'square',.05),180)}if(st===3){for(let i=0;i<3;i++)setTimeout(()=>tone(110,90,.14,'square',.08),i*160)}}catch(e){}}
function s8iCracks(n,th){if(!s8iGlass)return;const G=s8iGlass;const cm=new THREE.MeshBasicMaterial({color:'#e8f4ff',transparent:true,opacity:.85,side:THREE.DoubleSide});const cx=G.userData.cx||(G.userData.cx=(Math.random()-.5)*1.2),cy=G.userData.cy||(G.userData.cy=.3+Math.random()*.6);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,L=.4+Math.random()*1.6;let x=cx,y=cy;for(let s=0;s<3;s++){const l=L/3,b=a+(Math.random()-.5)*.6;const m=new THREE.Mesh(new THREE.PlaneGeometry(l,th*(1-s*.25)),cm);m.position.set(x+Math.cos(b)*l/2,y+Math.sin(b)*l/2,.01);m.rotation.z=b;G.add(m);x+=Math.cos(b)*l;y+=Math.sin(b)*l}}}
function s8iMark(S,lvl){const G=new THREE.Group();const q=s8iPos(S,.22);G.position.set(q[0],S.f*S8B_FH+1.9,q[1]);G.rotation.y=S.ry;sc.add(G);
const gl=new THREE.Mesh(new THREE.PlaneGeometry(4.2,3.6),new THREE.MeshStandardMaterial({color:'#a8c8d8',transparent:true,opacity:.16,metalness:.9,roughness:.05,side:THREE.DoubleSide,depthWrite:false}));G.add(gl);
const hm=new THREE.MeshBasicMaterial({color:'#1a1416',transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false});const hx=(Math.random()-.5)*1.6,hy=Math.random()*.8-.1;
const palm=new THREE.Mesh(new THREE.PlaneGeometry(.42,.45),hm);palm.position.set(hx,hy,.02);G.add(palm);for(let f=0;f<5;f++){const th=f===0;const F=new THREE.Mesh(new THREE.PlaneGeometry(.08,th?.3:.55),hm);F.position.set(hx+(th?-.3:(f-2.5)*.1),hy+(th?.02:.48),.02);F.rotation.z=th?.9:(f-2.5)*.06;G.add(F)}
const cm=new THREE.MeshBasicMaterial({color:'#e8f4ff',transparent:true,opacity:.8,side:THREE.DoubleSide});const th=.02+lvl*.025;for(let i=0;i<3+lvl*3;i++){const a=Math.random()*Math.PI*2;let x=hx,y=hy;for(let k=0;k<3;k++){const l=.25+Math.random()*.45,b=a+(Math.random()-.5)*.6;const m=new THREE.Mesh(new THREE.PlaneGeometry(l,th*(1-k*.25)),cm);m.position.set(x+Math.cos(b)*l/2,y+Math.sin(b)*l/2,.03);m.rotation.z=b;G.add(m);x+=Math.cos(b)*l;y+=Math.sin(b)*l}}
s8iMarks.push({G,t:T+120,f:S.f});while(s8iMarks.length>8){const o=s8iMarks.shift();try{sc.remove(o.G)}catch(e){}}}
function s8iHide(){if(s8iM)s8iM.visible=false;s8iGlassOff();s8iSt=0;s8iS=null}
function s8iBreak(){const S=s8iS,M=s8iM;const q=s8iPos(S,.25);for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.2+Math.random()*.35,.2+Math.random()*.35),s8iGlass?s8iGlass.material:new THREE.MeshBasicMaterial({color:'#a8c8d8'}));m.position.set(q[0]+(Math.random()-.5)*3.6*Math.cos(S.ry),S.f*S8B_FH+.4+Math.random()*3,q[1]-(Math.random()-.5)*3.6*Math.sin(S.ry));sc.add(m);const out=s8iPos(S,-3);s8iShards.push({m,vx:(out[0]-q[0])/3*(2+Math.random()*3)+(Math.random()-.5)*2,vz:(out[1]-q[1])/3*(2+Math.random()*3)+(Math.random()-.5)*2,vy:1+Math.random()*3,ttl:2.5,f:S.f})}
if(s8iGlass){sc.remove(s8iGlass);s8iGlass=null}const p=s8iPos(S,-1.2);M.position.x=p[0];M.position.z=p[1];s8iSt=4;s8iChaseT=T+11;
try{noise(.9,.5,4000);crash()}catch(e){}shake=1.1;toast('💥 ¡EL INQUILINO ROMPIÓ LA VITRINA! ¡CORRE!',2)}
function s8iUpd(dt){if(!s8b||!me){if(s8iM)s8iM.visible=false;return}if(!s8iM){s8iM=mkInquilino();sc.add(s8iM)}
for(let i=s8iShards.length-1;i>=0;i--){const q=s8iShards[i];q.ttl-=dt;q.vy-=9.8*dt;q.m.position.x+=q.vx*dt;q.m.position.z+=q.vz*dt;q.m.position.y=Math.max(q.f*S8B_FH+.02,q.m.position.y+q.vy*dt);q.m.rotation.x+=dt*5;q.m.rotation.y+=dt*3;if(q.ttl<=0){sc.remove(q.m);s8iShards.splice(i,1)}}
for(let i=s8iMarks.length-1;i>=0;i--){const o=s8iMarks[i];o.G.visible=o.f===s8bFl;if(T>o.t){sc.remove(o.G);s8iMarks.splice(i,1)}}
const M=s8iM,U=M.userData;
if(s8iSt===0){if(T>s8iNext&&!s8bRide){const S=s8iPick();if(S){s8iS=S;s8iSt=1;s8iT=T+4;s8iShow(1)}else s8iNext=T+3}return}
if(s8iSt<4){if(s8iS.f!==s8bFl||s8bRide){s8iHide();s8iNext=T+20;return}
const hq=s8iPos(s8iS,1),hp={x:hq[0],z:hq[1]};const dx=hp.x-me.x,dz=hp.z-me.z,d=Math.hypot(dx,dz)||1;const fx=Math.cos(pyaw),fz=-Math.sin(pyaw);const look=(dx*fx+dz*fz)/d;
if(d>40){s8iHide();s8iNext=T+8;return}
const seen=look>(s8iSt===1?.96:.93)&&d<34;
if(seen){s8iSeenN++;try{tone(600,120,.25,'sine',.05);noise(.15,.15,1200)}catch(e){}if(s8iSt>=2)toast(['👀 …¿viste eso?','👀 Algo se escondió en la tienda','👀 Había una mano en el vidrio…'][s8iSeenN%3],1.4);try{s8iMark(s8iS,s8iSt)}catch(e){}s8iHide();s8iNext=T+9+Math.random()*9;return}
U.head.rotation.y=Math.sin(T*1.3)*.15;if(s8iSt===3)U.eyes.forEach(e=>{e.position.x=e.position.x*.9+(dx>0?-.02:.02)});
if(s8iSt===3&&T>s8iT-1.3&&!s8iCrk){s8iCrk=1;s8iCracks(7,.1);for(let i=0;i<7;i++)setTimeout(()=>{try{noise(.06,.22,5000);tone(2400+Math.random()*1500,1800,.04,'square',.05)}catch(e){}},i*170);shake=.25}
if(T>s8iT){if(s8iSt<3){s8iSt++;s8iT=T+3.4;s8iShow(s8iSt)}else{s8iCrk=0;s8iBreak()}}return}
// ¡persecución!
if(s8iSt===4){if(over){s8iHide();return}const dx=me.x-M.position.x,dz=me.z-M.position.z,d=Math.hypot(dx,dz)||1;const sp=5.2;const nx=M.position.x+dx/d*sp*dt,nz=M.position.z+dz/d*sp*dt;let ok=true;try{ok=s8bOK(nx,nz)}catch(e){}if(ok){M.position.x=nx;M.position.z=nz}else{try{if(s8bOK(nx,M.position.z))M.position.x=nx;else if(s8bOK(M.position.x,nz))M.position.z=nz}catch(e){}}
M.rotation.y=Math.atan2(dx,dz);const w=T*7;U.body.position.y=Math.abs(Math.sin(w))*.12;U.arms.forEach((a,i)=>{a.A.rotation.set(-.9+Math.sin(w+i*Math.PI)*.5,0,(i?-1:1)*.2);a.el.rotation.x=-.5});U.head.rotation.set(.1,0,Math.sin(w*.5)*.2);
if(d<1.9&&T>s8iHitT&&!crouch||d<1.4&&T>s8iHitT){s8iHitT=T+2;shake=1.2;try{crash()}catch(e){}ch5Hurt('¡EL INQUILINO TE ATRAPÓ!');s8iChaseT=Math.min(s8iChaseT,T+.4)}
if(T>s8iChaseT||d>45){s8iHide();s8iNext=T+40+Math.random()*25;toast('🏚 El Inquilino se metió a otra tienda…',1.6)}}}
