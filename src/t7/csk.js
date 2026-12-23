/* ---------- 💀 SKULL (versión hecha a mano) ---------- */
function mkSkull(){const g=new THREE.Group(),root=new THREE.Group();g.add(root);const HIP=1.3;root.position.y=HIP;
const SK=new THREE.MeshStandardMaterial({color:'#b9a39b',roughness:.75}),SK2=new THREE.MeshStandardMaterial({color:'#a08880',roughness:.8}),BONE=new THREE.MeshStandardMaterial({color:'#ece3cc',roughness:.45}),BONE2=new THREE.MeshStandardMaterial({color:'#cfc2a4',roughness:.55}),
HOLE=new THREE.MeshBasicMaterial({color:'#070505'}),EYE=new THREE.MeshBasicMaterial({color:'#ff2a20'}),B1=new THREE.MeshStandardMaterial({color:'#7a0a0e',roughness:.3,metalness:.1}),B2=new THREE.MeshStandardMaterial({color:'#a8141a',roughness:.25}),B3=new THREE.MeshStandardMaterial({color:'#4a0507',roughness:.5}),NAIL=new THREE.MeshStandardMaterial({color:'#2a2420',roughness:.3}),TEN=new THREE.MeshStandardMaterial({color:'#8a5a54',roughness:.6});
const sph=(p,r,m,x,y,z,sx,sy,sz)=>{const q=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),m);q.position.set(x||0,y||0,z||0);q.scale.set(sx||1,sy||1,sz||1);p.add(q);return q};
const cyl=(p,r1,r2,h,m,x,y,z)=>{const q=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,12),m);q.position.set(x||0,y||0,z||0);p.add(q);return q};
let rs=31;const R=()=>{rs=(rs*9301+49297)%233280;return rs/233280};
// cadera
sph(root,.15,SK,0,0,0,.85,.7,1.05);sph(root,.05,BONE2,0,.02,.17,1,1,.6);sph(root,.05,BONE2,0,.02,-.17,1,1,.6);
// torso flaco con costillas y columna
const tor=new THREE.Group();tor.position.y=.1;root.add(tor);cyl(tor,.11,.14,.3,SK,0,.15,0);const ch=sph(tor,.19,SK,0,.5,0,.72,1.15,1.15);sph(tor,.13,SK2,-.02,.28,0,.8,.8,1.1);
for(let i=0;i<5;i++){const y=.36+i*.065,r=.17-Math.abs(i-1.5)*.012;const rb=new THREE.Mesh(new THREE.TorusGeometry(r,.013,6,22,Math.PI*1.1),BONE2);rb.position.set(.03,y,0);rb.rotation.set(Math.PI/2,0,Math.PI/2+.25);rb.rotation.order='XZY';rb.rotation.y=-Math.PI*.55;tor.add(rb)}
sph(tor,.03,BONE,.13,.55,0,.5,2.6,.6);for(let i=0;i<9;i++)sph(tor,.024,BONE2,-.13+(i>6?.02:0),.05+i*.085,0,1,.7,1);
// sangre en el cuerpo
for(let i=0;i<16;i++){const a=(R()*2-1)*2.8,y=.05+R()*.7,r=.14+(y>.38?.04:0);sph(tor,.014+R()*.026,R()<.45?B1:(R()<.5?B2:B3),Math.cos(a)*r*.78,y,Math.sin(a)*r*1.08,1.3+R(),.9+R(),.22)}
for(let i=0;i<5;i++)cyl(tor,.01,.004,.15+R()*.3,B1,.12,.45-R()*.35,(R()-.5)*.26);
// cuello y CALAVERA
const nk=new THREE.Group();nk.position.y=.78;tor.add(nk);cyl(nk,.045,.055,.13,SK,0,.06,0);for(let i=0;i<2;i++)sph(nk,.022,BONE2,-.045,.03+i*.06,0);cyl(nk,.008,.008,.14,TEN,.02,.06,.035);cyl(nk,.008,.008,.14,TEN,.02,.06,-.035);
const hd=new THREE.Group();hd.position.y=.14;nk.add(hd);
sph(hd,.15,BONE,-.01,.12,0,1.05,1,.9);sph(hd,.12,BONE,.07,.04,0,.9,.85,.85);// cráneo y cara
[-1,1].forEach(k=>{const so=sph(hd,.05,HOLE,.145,.08,k*.055,.55,1,1);sph(hd,.012,EYE,.168,.075,k*.055);sph(hd,.028,BONE2,.14,.03,k*.09,.8,.6,1);// cuencas, ojos rojos, pómulos
sph(hd,.035,BONE2,.05,.08,k*.13,.7,1,.4)});
const nose=new THREE.Mesh(new THREE.ConeGeometry(.022,.05,3),HOLE);nose.position.set(.18,.015,0);nose.rotation.z=Math.PI;hd.add(nose);
const brow=new THREE.Mesh(new THREE.BoxGeometry(.04,.025,.2),BONE2);brow.position.set(.14,.135,0);hd.add(brow);
for(let i=0;i<8;i++){const t=new THREE.Mesh(new THREE.BoxGeometry(.018,.032,.014),BONE);t.position.set(.165-Math.abs(i-3.5)*.008,-.025,(i-3.5)*.019);hd.add(t)}
const jaw=new THREE.Group();jaw.position.set(.02,-.03,0);hd.add(jaw);const jb=sph(jaw,.09,BONE,.07,-.035,0,1,.42,.85);for(let i=0;i<8;i++){const t=new THREE.Mesh(new THREE.BoxGeometry(.017,.028,.013),BONE);t.position.set(.14-Math.abs(i-3.5)*.008,-.005,(i-3.5)*.018);jaw.add(t)}
const ck=new THREE.Mesh(new THREE.BoxGeometry(.004,.14,.01),B3);ck.position.set(.03,.2,.09);ck.rotation.x=.6;hd.add(ck);const ck2=new THREE.Mesh(new THREE.BoxGeometry(.004,.12,.01),B3);ck2.position.set(-.04,.17,-.1);ck2.rotation.x=-.4;hd.add(ck2);
sph(hd,.04,B1,.05,.2,-.06,1.5,.5,1.2);for(let i=0;i<4;i++)cyl(hd,.006,.003,.08+R()*.12,B1,.12+R()*.04,-.06-R()*.04,(R()-.5)*.12);
// brazos larguísimos con garras
const arms=[-1,1].map(k=>{const sh=new THREE.Group();sh.position.set(0,.68,k*.2);tor.add(sh);sph(sh,.06,SK,0,0,0);sph(sh,.035,BONE2,0,.04,k*.02);const UA=.62,FA=.6;
cyl(sh,.045,.035,UA,SK,0,-UA/2,0);cyl(sh,.007,.007,UA*.8,TEN,.035,-UA/2,0);const el=new THREE.Group();el.position.y=-UA;sh.add(el);sph(el,.04,SK2,0,0,0);sph(el,.025,BONE2,-.035,0,0);
cyl(el,.035,.027,FA,SK,0,-FA/2,0);for(let i=0;i<3;i++)sph(el,.02+R()*.02,R()<.5?B1:B2,(R()-.5)*.05,-.1-R()*.3,(R()-.5)*.05,1,1.6,.5);
const hn=new THREE.Group();hn.position.y=-FA;el.add(hn);sph(hn,.045,SK2,0,-.03,0,.6,1,1.1);const fingers=[];
for(let f=0;f<4;f++){const fg=new THREE.Group();fg.position.set(.02,-.07,(f-1.5)*.025);fg.rotation.x=(f-1.5)*.12;hn.add(fg);fg.segs=[];let p=fg;for(let s=0;s<3;s++){const j=new THREE.Group();fg.segs.push(j);if(s)j.position.y=-.06;p.add(j);cyl(j,.011,.009,.06,SK2,0,-.03,0);sph(j,.012,SK2,0,0,0);if(s==2){const cl=new THREE.Mesh(new THREE.ConeGeometry(.009,.07,5),NAIL);cl.position.y=-.09;cl.rotation.z=.4;j.add(cl)}p=j}fingers.push(fg)}
const th=new THREE.Group();th.position.set(.04,-.04,-k*.03);th.rotation.z=.7;hn.add(th);cyl(th,.011,.009,.07,SK2,0,-.035,0);const tc=new THREE.Mesh(new THREE.ConeGeometry(.009,.06,5),NAIL);tc.position.y=-.09;th.add(tc);
return{sh,el,hn,fingers,k}});
// piernas flacas con rodillas huesudas
const legs=[-1,1].map(k=>{const hip=new THREE.Group();hip.position.set(0,0,k*.11);root.add(hip);const TH=.66,SHL=.62;cyl(hip,.075,.05,TH,SK,0,-TH/2,0);cyl(hip,.008,.008,TH*.7,TEN,.05,-TH/2,0);
const kn=new THREE.Group();kn.position.y=-TH;hip.add(kn);sph(kn,.055,SK2,0,0,0);sph(kn,.035,BONE,.04,0,0,.7,1,1);cyl(kn,.05,.035,SHL,SK,0,-SHL/2,0);cyl(kn,.012,.012,SHL*.8,BONE2,.04,-SHL/2,0);
for(let i=0;i<3;i++)sph(kn,.02+R()*.025,R()<.5?B1:B3,(R()-.4)*.06,-.1-R()*.4,(R()-.5)*.06,1,1.5,.5);
const an=new THREE.Group();an.position.y=-SHL;kn.add(an);sph(an,.04,SK2,0,0,0);sph(an,.05,SK,.06,-.03,0,1.7,.45,.8);for(let t=0;t<3;t++){const to=cyl(an,.012,.008,.09,SK2,.16,-.04,(t-1)*.03);to.rotation.z=Math.PI/2;const tn=new THREE.Mesh(new THREE.ConeGeometry(.008,.04,4),NAIL);tn.position.set(.22,-.045,(t-1)*.03);tn.rotation.z=-Math.PI/2;an.add(tn)}
return{hip,kn,an}});
const pud=new THREE.Mesh(new THREE.CircleGeometry(.38,20),new THREE.MeshStandardMaterial({color:'#5a0508',roughness:.15,metalness:.2,transparent:true,opacity:.85}));pud.rotation.x=-Math.PI/2;pud.position.set(.05,.012,0);g.add(pud);
if(g.traverse)g.traverse(q=>{if(q.isMesh)q.castShadow=true});
function anim(t,mode,cr,atk,dt){const run=mode==='run',wk=mode==='walk'||run,kil=mode==='kill';const amp=run?.8:wk?.5:0,sp=run?9.5:6;
legs.forEach((L,i)=>{const o=t*sp+(i?Math.PI:0),s=Math.sin(o),c=Math.cos(o);const a=amp*s+cr*1.1,kb=-(wk?Math.max(0,-c)*(run?1:.6):0)-cr*2;L.hip.rotation.z=a;L.kn.rotation.z=kb;L.an.rotation.z=-(a+kb)*.85});
const low=cr>0?1.28-(.66*Math.cos(cr*1.1)+.62*Math.cos(cr*1.1-cr*2)):0;root.position.y=HIP-low*.98+(wk?Math.abs(Math.sin(t*sp))*.04:0);
arms.forEach((A,i)=>{const o=t*sp+(i?0:Math.PI);let sw=wk?Math.sin(o)*(run?.9:.5):Math.sin(t*1.4+i)*.06;let elb=-.25-(run?.5:0),spread=-A.k*.12;
if(kil){sw=1.35+Math.sin(t*16+i)*.25;elb=-.3;spread=-A.k*.05}if(mode==='pry'){sw=1.25;elb=-.6+Math.sin(t*8+i*2)*.3}
A.sh.rotation.z=sw;A.sh.rotation.x=spread+(run?A.k*.1:0);A.el.rotation.z=elb;const cl=kil?1.1:mode==='pry'?.9:.35+Math.sin(t*2+i)*.1;A.fingers.forEach(f=>f.segs.forEach(p=>{p.rotation.z=-cl*.6}))});
jaw.rotation.z=kil?-.5-Math.sin(t*20)*.15:-.05-Math.max(0,Math.sin(t*.7))*.08;hd.rotation.z=Math.sin(t*1.1)*.06+(kil?.25:0)-(run?.2:0);hd.rotation.y=Math.sin(t*.6)*.25*(mode==='idle'?1:.3);
root.rotation.z=-(run?.35:wk?.15:0)-cr*.35-(kil?.4:0);tor.rotation.z=run?-.15:-.05;tor.rotation.x=wk?Math.sin(t*sp)*.08:Math.sin(t*.9)*.02;
if(mode==='fall'){root.rotation.x=1.45;root.position.y=.25}else root.rotation.x=0}
anim(0,'idle',0,0,0);return{g,anim,root,list:['idle','walk','run','crouch','pry','kill'],t:0}}
