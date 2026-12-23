/* ---------- 🧍 MANIKI (versión hecha a mano) + sistema de modelos propios ---------- */
var cvList=[];
function mkManiki(){const g=new THREE.Group(),root=new THREE.Group();g.add(root);const HIP=1.45;root.position.y=HIP;
const PL=new THREE.MeshStandardMaterial({color:'#e6d9c6',roughness:.32,metalness:.05}),PL2=new THREE.MeshStandardMaterial({color:'#d8c8b0',roughness:.4}),SEAM=new THREE.MeshStandardMaterial({color:'#6a5a4a',roughness:.6}),
B1=new THREE.MeshStandardMaterial({color:'#7a0a0e',roughness:.28,metalness:.1}),B2=new THREE.MeshStandardMaterial({color:'#a8141a',roughness:.22,metalness:.1}),B3=new THREE.MeshStandardMaterial({color:'#4a0507',roughness:.5}),
BONE=new THREE.MeshStandardMaterial({color:'#efe6cf',roughness:.5}),FL=new THREE.MeshStandardMaterial({color:'#8a1c22',roughness:.6}),MT=new THREE.MeshStandardMaterial({color:'#8a9098',metalness:.8,roughness:.3}),DK=new THREE.MeshStandardMaterial({color:'#2a2220',roughness:.6});
const sph=(p,r,m,x,y,z,sx,sy,sz)=>{const q=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),m);q.position.set(x||0,y||0,z||0);q.scale.set(sx||1,sy||1,sz||1);p.add(q);return q};
const cyl=(p,r1,r2,h,m,x,y,z)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,16),m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
const ring=(p,r,y,m)=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,.008,6,28),m||SEAM);t.rotation.x=Math.PI/2;t.position.y=y;p.add(t);return t};
const jag=(p,r,y,n,m,out)=>{for(let i=0;i<n;i++){const a=i/n*6.283,c=new THREE.Mesh(new THREE.ConeGeometry(.018,.05+Math.random()*.05,4),m||PL);c.position.set(Math.cos(a)*r,y,Math.sin(a)*r);c.rotation.z=out?-Math.cos(a)*.6:0;c.rotation.x=out?Math.sin(a)*.6:0;p.add(c)}};
let rs=17;const R=()=>{rs=(rs*9301+49297)%233280;return rs/233280};
// cadera y torso (liso, sin detalles: es un maniquí)
const pel=sph(root,.2,PL,0,.05,0,1,.75,1.25);ring(root,.205,.13);
const tor=new THREE.Group();tor.position.y=.12;root.add(tor);cyl(tor,.15,.18,.36,PL,0,.2,0);ring(tor,.152,.38);const ch=sph(tor,.22,PL,0,.56,0,.85,1.1,1.3);sph(tor,.15,PL,0,.36,0,1,.8,1.2);
// muñones de los hombros (sin brazos, rotos)
[-1,1].forEach(k=>{const s=new THREE.Group();s.position.set(0,.7,k*.25);tor.add(s);sph(s,.085,PL,0,0,0,1,1,.9);const cap=new THREE.Mesh(new THREE.CircleGeometry(.07,16),FL);cap.position.z=k*.075;cap.rotation.y=k>0?0:Math.PI;s.add(cap);const bn=cyl(s,.022,.025,.09,BONE,0,0,k*.08);bn.rotation.x=Math.PI/2;sph(s,.03,BONE,0,0,k*.12);
const jg=new THREE.Group();jg.position.z=k*.07;jg.rotation.x=Math.PI/2*k;s.add(jg);jag(jg,.075,0,9,PL,true);
for(let i=0;i<4;i++){const d=cyl(s,.012,.006,.18+R()*.3,B1,(R()-.5)*.06,-.12-R()*.12,k*(.06+R()*.02));d.position.y=-(d.geometry.parameters?.18:.15)}sph(s,.05,B2,0,-.06,k*.07,1.2,1.5,.4)});
// cuello y cabeza sin cara (un poquito de nariz y cuencas oscuras)
const nk=new THREE.Group();nk.position.y=.84;tor.add(nk);cyl(nk,.05,.06,.14,PL,0,.07,0);ring(nk,.055,.02);
const hd=new THREE.Group();hd.position.y=.17;nk.add(hd);sph(hd,.135,PL,0,.08,0,.88,1.22,.86);sph(hd,.024,PL2,.11,.06,0,1.4,1.2,.8);[-1,1].forEach(k=>sph(hd,.032,DK,.095,.13,k*.045,.4,.7,1));
const cr=new THREE.Mesh(new THREE.BoxGeometry(.004,.13,.012),B3);cr.position.set(.06,.17,-.07);cr.rotation.x=.5;hd.add(cr);sph(hd,.03,B1,.08,.1,-.07,1,1.6,.4);for(let i=0;i<3;i++)cyl(hd,.006,.003,.12+R()*.1,B1,.1,.0-R()*.04,-.05+i*.03);
// piernas larguísimas: una con la espinilla rota y hueso de fuera, otra con hueso saliéndose del muslo
const legs=[-1,1].map(k=>{const hip=new THREE.Group();hip.position.set(0,0,k*.12);root.add(hip);sph(hip,.11,PL,0,-.02,0);const TH=.74,SH=.7;
const thigh=cyl(hip,.11,.075,TH,PL,0,-TH/2,0);const kn=new THREE.Group();kn.position.y=-TH;hip.add(kn);sph(kn,.072,PL,0,0,0);ring(kn,.074,0);
if(k>0){// muslo roto con hueso de fuera
const bn=new THREE.Group();bn.position.set(.06,-TH*.45,.05);bn.rotation.set(.3,0,-.9);hip.add(bn);cyl(bn,.018,.022,.22,BONE,0,.1,0);sph(bn,.032,BONE,0,.22,0,1.2,.9,1);sph(bn,.028,BONE,.02,.24,.02);sph(hip,.06,FL,.07,-TH*.45,.05,1,1.4,.6);jag(bn,.03,.0,7,PL,true);for(let i=0;i<3;i++)cyl(hip,.01,.005,.25+R()*.2,B1,.08,-TH*.55-R()*.1,.03+i*.02)}
// espinilla: la izquierda abierta con hueso y carne
let sh;if(k<0){const a=cyl(kn,.07,.064,SH*.32,PL,0,-SH*.16,0);const tib=cyl(kn,.022,.022,SH*.36,BONE,.01,-SH*.5,0);sph(kn,.03,BONE,.01,-SH*.33,0,1.3,.8,1.3);sph(kn,.03,BONE,.01,-SH*.67,0,1.3,.8,1.3);
const fl=new THREE.Mesh(new THREE.CylinderGeometry(.045,.04,SH*.3,10,1,true,0,3.6),FL);fl.position.set(-.01,-SH*.5,0);kn.add(fl);jag(kn,.066,-SH*.32,10,PL,false);const lo=cyl(kn,.062,.05,SH*.32,PL,0,-SH*.84,0);const jg2=new THREE.Group();jg2.position.y=-SH*.68;jg2.rotation.x=Math.PI;kn.add(jg2);jag(jg2,.062,0,10,PL,false);
for(let i=0;i<5;i++){const d=cyl(kn,.012,.005,.1+R()*.25,B1,(R()-.5)*.08,-SH*.7-R()*.15,(R()-.5)*.08)}const rod=cyl(kn,.012,.012,.32,MT,-.07,-SH*.62,0);rod.rotation.z=.5;sph(kn,.018,MT,-.15,-SH*.48,0)}
else{cyl(kn,.07,.05,SH,PL,0,-SH/2,0)}
const an=new THREE.Group();an.position.y=-SH;kn.add(an);sph(an,.05,PL,0,0,0);const ft=sph(an,.07,PL,.08,-.035,0,1.9,.5,.85);sph(an,.04,PL2,.2,-.045,0,1.2,.4,.9);
for(let i=0;i<5;i++)sph(i<3?hip:kn,.025+R()*.04,R()<.5?B1:B2,(R()-.3)*.12,-.1-R()*.5,(R()-.5)*.14,1,1.6,.35);return{hip,kn,an,k}});
// sangre por todo el cuerpo
for(let i=0;i<14;i++){const a=(R()*2-1)*2.6,y=.05+R()*.75,r=.15+(y>.45?.06:0);const q=sph(tor,.018+R()*.035,R()<.45?B1:(R()<.5?B2:B3),Math.cos(a)*r*.85,y,Math.sin(a)*r*1.2,1.3+R(),.9+R(),.3);q.lookAt?q.rotation.y=-a:0}
for(let i=0;i<5;i++)cyl(tor,.012,.005,.2+R()*.3,B1,.17,.5-R()*.4,(R()-.5)*.3);sph(root,.1,B1,.12,-.06,0,1,.6,1.3);
// charco de sangre bajo los pies
const pud=new THREE.Mesh(new THREE.CircleGeometry(.42,20),new THREE.MeshStandardMaterial({color:'#5a0508',roughness:.15,metalness:.2,transparent:true,opacity:.9}));pud.rotation.x=-Math.PI/2;pud.position.set(.05,.012,0);g.add(pud);
if(g.traverse)g.traverse(q=>{if(q.isMesh)q.castShadow=true});
let tw=0,twT=0;function anim(t,mode,cr,atk,dt){const run=mode==='run',wk=mode==='walk'||run,kil=mode==='kill';const amp=run?.75:wk?.48:0,sp=run?9:6;
legs.forEach((L,i)=>{const o=t*sp+(i?Math.PI:0),s=Math.sin(o),c=Math.cos(o);const a=amp*s+cr*1.15,kb=-(wk?Math.max(0,-c)*(run?.9:.55):0)-cr*2.1;L.hip.rotation.z=a;L.kn.rotation.z=kb;L.an.rotation.z=-(a+kb)*.85});
const legL=.74+.7;const low=cr>0?legL-( .74*Math.cos(cr*1.15)+.7*Math.cos(cr*1.15-cr*2.1)):0;root.position.y=HIP-low*.98+(wk?Math.abs(Math.sin(t*sp))*.03:0)-(kil?.1:0);
twT-=dt||0;if(twT<=0){twT=.6+Math.random()*2.4;tw=(Math.random()-.5)*1.1}hd.rotation.y+=(tw*(mode==='idle'?1:.4)-hd.rotation.y)*Math.min(1,(dt||0)*14);hd.rotation.z=Math.sin(t*1.3)*.05+(kil?-.4:0);
root.rotation.z=-(run?.22:wk?.08:0)-cr*.35-(kil?.55+Math.sin(t*22)*.1:0);tor.rotation.x=wk?Math.sin(t*sp)*.06:Math.sin(t*.9)*.015;tor.rotation.z=kil?-.3:0;
if(mode==='fall'){root.rotation.x=1.45;root.position.y=.25}else root.rotation.x=0}
anim(0,'idle',0,0,0);return{g,anim,root,list:['idle','walk','run','crouch','kill'],t:0}}
function cvReg(o,build){if(!o||!o.g)return o;try{const V=build();o.cv=V;o.cv.hide=[];o.g.traverse(q=>{if(q.isMesh&&q.visible&&!(q.geometry&&q.geometry.type==='CircleGeometry')){q.visible=false;o.cv.hide.push(q)}});o.cv.seen=new WeakSet();o.cv.hide.forEach(q=>o.cv.seen.add(q));(o.rig||o.g).add(V.g);V.px=o.x||0;V.pz=o.z||0;V.sp=0;cvList.push(o)}catch(e){o.cv=null}return o}
function cvUpd(dt){if(!cvList.length||dt<=0)return;for(let i=cvList.length-1;i>=0;i--){const o=cvList[i],V=o.cv;if(!V)continue;if(!o.g.parent){V.gone=(V.gone||0)+1;if(V.gone>900)cvList.splice(i,1);continue}V.gone=0;
V.g.visible=!(o.wv&&!o.wv.off&&(typeof mkOn==='undefined'||mkOn));V.hide.forEach(q=>q.visible=false);o.g.traverse(q=>{if(!q.isMesh||V.seen.has(q))return;V.seen.add(q);let p=q;while(p&&p!==o.g){if(p===V.g||(o.wv&&p===o.wv.w))return;p=p.parent}if(q.geometry&&q.geometry.type==='CircleGeometry')return;q.visible=false;V.hide.push(q)});
const d=Math.hypot((o.x||0)-V.px,(o.z||0)-V.pz)/dt;V.px=o.x||0;V.pz=o.z||0;V.sp+=(Math.min(d,12)-V.sp)*Math.min(1,dt*6);const frz=o.frozen||(typeof s6FrzT!=='undefined'&&T<s6FrzT);
let mode=o.cvForce||(o.dead||o.fallT>0?'fall':V.sp>2.8?'run':(V.sp>.25||o.walking)?'walk':'idle');let cr=Math.max(0,Math.min(1,o.cr||0));if(mode==='crouch'){cr=1;mode=V.sp>.25||o.walking?'walk':'idle'}
if(!o.cvForce&&typeof over!=='undefined'&&over&&me&&o.active&&Math.hypot(me.x-o.x,me.z-o.z)<3.5)mode='kill';
const gs=o.g.scale,bx=o.bs||gs.x||1;V.g.scale.set(1,(1-.12*cr)/(gs.y/(gs.x||1)||1),(gs.x||1)/(gs.z||1));if(!frz)V.t+=dt*(1-.4*cr);V.anim(V.t,mode,cr,0,frz?0:dt)}}
