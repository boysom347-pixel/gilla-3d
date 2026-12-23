/* ---------- 💦 MODO DON'T SPLASH ---------- */
var dsOn=false,dsSc=null,dsCam=null,dsLv=0,dsPl=[],dsP=null,dsMon=null,dsSh=null,dsFx=[],dsDead=0,dsBusy=false,dsGoalG=null,dsWat=null,dsJumpQ=false,dsMsgT=0,dsWin=false,dsAlertT=0;
var dsStory=false,dsLagSc=null,dsLagSh=null,dsLagW=null,dsLabSc=null,dsLabSh=null,dsLabW=null,dsRoom=null,dsLabFx=null;
var DS_LAB=[{n:7,g:[1.5,2.1],r:[1.4,1.8],sink:0,zz:1,txt:'El agua ya cubre el piso. Salta por las mesas hasta la compuerta.'},{n:9,g:[1.7,2.3],r:[1.2,1.5],sink:.45,cyc:[3,2.3],zz:1.4,txt:'Las CAJAS que flotan se hunden. Las mesas con RAYAS NEGRAS aguantan.'},{n:11,g:[1.8,2.4],r:[1.1,1.4],sink:.6,cyc:[2.5,2.4],zz:1.8,txt:'El agua sigue subiendo… ¡llega al DUCTO de escape!'}];
var DS_LV=[{n:6,g:[1.4,2.0],r:[1.5,1.9],sink:0,zz:.6,txt:'Salta de plataforma en plataforma. ¡NO toques el agua!'},
{n:8,g:[1.8,2.5],r:[1.2,1.6],sink:0,zz:1.6,txt:'Saltos más largos… cuidado.'},
{n:9,g:[1.7,2.4],r:[1.3,1.6],sink:.45,cyc:[3.2,2.2],zz:1.2,txt:'Algunas plataformas se HUNDEN. Las de rayas negras nunca se hunden.'},
{n:10,g:[1.8,2.5],r:[1.1,1.5],sink:.6,cyc:[2.6,2.2],zz:1.8,txt:'Más plataformas que se hunden… y más rápido.'},
{n:11,g:[1.9,2.5],r:[1,1.3],sink:.65,cyc:[2.3,2.4],zz:2.2,txt:'Plataformas chiquitas. Fíjate bien antes de saltar.'},
{n:13,g:[2,2.6],r:[.95,1.25],sink:.75,cyc:[2,2.6],zz:2.6,txt:'ÚLTIMO NIVEL. Casi todo se hunde. ¡Tú puedes!'}];
function dsRnd(seed){let s=seed*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280}}
/* ===== Mako, el tiburón de 4 patas ===== */
function dsSkinMat(top,bot){let mt;try{mt=new THREE.MeshStandardMaterial({color:'#ffffff',vertexColors:true,roughness:.55,metalness:.05});mt.userData={top:new THREE.Color(top),bot:new THREE.Color(bot)}}catch(e){mt=new THREE.MeshStandardMaterial({color:top})}return mt}
function dsLathe(pts,top,bot,seg){let geo;try{geo=new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0],p[1])),seg||28);const P=geo.attributes.position,C=[],ct=new THREE.Color(top),cb=new THREE.Color(bot);for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),r=Math.hypot(x,z)||1,k=Math.max(0,Math.min(1,(-x/r)*.9+.55));const c=cb.clone().lerp(ct,k);C.push(c.r,c.g,c.b)}geo.setAttribute('color',new THREE.Float32BufferAttribute(C,3));geo.computeVertexNormals()}catch(e){geo=new THREE.SphereGeometry(.6,20,14)}return geo}
function mkShark(){const g=new THREE.Group(),root=new THREE.Group();g.add(root);const TOP='#4e6f8c',BOT='#e9ecef';
const SK=new THREE.MeshStandardMaterial({color:'#ffffff',vertexColors:true,roughness:.5,metalness:.05}),SKS=new THREE.MeshStandardMaterial({color:'#4e6f8c',roughness:.5}),BE=new THREE.MeshStandardMaterial({color:'#e9ecef',roughness:.6}),DK=new THREE.MeshStandardMaterial({color:'#1d2a36',roughness:.4}),
B1=new THREE.MeshStandardMaterial({color:'#7a0a0e',roughness:.3,metalness:.1}),B2=new THREE.MeshStandardMaterial({color:'#a8141a',roughness:.25,metalness:.1}),B3=new THREE.MeshStandardMaterial({color:'#4a0507',roughness:.5}),GUM=new THREE.MeshStandardMaterial({color:'#8a2230',roughness:.6}),TT=new THREE.MeshStandardMaterial({color:'#f4efe0',roughness:.35}),TTB=new THREE.MeshStandardMaterial({color:'#d89a92',roughness:.35}),CL=new THREE.MeshStandardMaterial({color:'#1a1a1a',roughness:.3});
const PRO=[[0,-2.25],[.08,-2.15],[.22,-1.8],[.42,-1.2],[.58,-.5],[.66,.15],[.64,.7],[.55,1.15],[.4,1.55],[.22,1.85],[.08,2.02],[0,2.08]];
const body=new THREE.Mesh(dsLathe(PRO,TOP,BOT,32),SK);body.rotation.z=-Math.PI/2;body.scale.set(.95,1,.82);root.add(body);
const ry=x=>{let a=PRO[0],b=PRO[PRO.length-1];for(let i=0;i<PRO.length-1;i++)if(x>=PRO[i][1]&&x<=PRO[i+1][1]){a=PRO[i];b=PRO[i+1];break}const t=(x-a[1])/((b[1]-a[1])||1);return a[0]+(b[0]-a[0])*t};
const sph=(p,r,m,x,y,z,sx,sy,sz)=>{const q=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),m);q.position.set(x,y,z);q.scale.set(sx||1,sy||1,sz||1);p.add(q);return q};
const cone=(p,r,h,m,x,y,z,rx,ry_,rz,sz)=>{const q=new THREE.Mesh(new THREE.ConeGeometry(r,h,12),m);q.position.set(x,y,z);q.rotation.set(rx||0,ry_||0,rz||0);if(sz)q.scale.z=sz;p.add(q);return q};
// aletas
const dor=cone(root,.42,1.05,SKS,-.1,.95,0,0,0,.45,.22);const dor2=cone(root,.14,.35,SKS,-1.55,.42,0,0,0,.6,.3);
const tail=new THREE.Group();tail.position.x=-2.15;root.add(tail);cone(tail,.2,1.15,SKS,-.25,.45,0,0,0,.75,.25);cone(tail,.15,.75,SKS,-.15,-.3,0,0,0,2.35,.25);
const pecs=[-1,1].map(k=>{const p=new THREE.Group();p.position.set(.75,-.32,k*.45);root.add(p);cone(p,.22,.85,SKS,-.15,-.3,k*.18,k*.9,0,2.6,.22);return p});
// branquias
[-1,1].forEach(k=>{for(let i=0;i<5;i++){const x=1.05-i*.13,r=ry(x)*.82;const gl=new THREE.Mesh(new THREE.BoxGeometry(.025,.32,.03),DK);gl.position.set(x,.02,k*(r+.005));gl.rotation.x=k*.15;root.add(gl)}});
// ojos
[-1,1].forEach(k=>{const x=1.5,r=ry(x)*.82;sph(root,.085,new THREE.MeshStandardMaterial({color:'#050505',roughness:.05,metalness:.3}),x,.17,k*(r-.02));sph(root,.022,new THREE.MeshBasicMaterial({color:'#ffffff'}),x+.04,.21,k*(r+.03));sph(root,.04,B1,x-.02,.05,k*(r+.0),1.2,2.2,.6)});
[-1,1].forEach(k=>sph(root,.025,DK,1.92,.05,k*.1));
// boca y dientes
const jaw=new THREE.Group();jaw.position.set(1.05,-.28,0);root.add(jaw);sph(jaw,.42,BE,.45,-.06,0,1.55,.28,.95);sph(jaw,.36,GUM,.42,.03,0,1.45,.18,.85);
const up=new THREE.Group();up.position.set(1.05,-.22,0);root.add(up);sph(up,.4,GUM,.45,.02,0,1.5,.16,.9);
for(let i=0;i<13;i++){const a=-1.2+i*(2.4/12),x=.45+Math.cos(a)*.52,z=Math.sin(a)*.34;const bl=(i%3==0);cone(up,.035,.16,bl?TTB:TT,x,-.08,z,Math.PI,0,0);cone(jaw,.033,.15,(i%4==1)?TTB:TT,x-.02,.06,z*.95,0,0,0)}
for(let i=0;i<9;i++){const a=-1+i*.25,x=.3+Math.cos(a)*.42,z=Math.sin(a)*.26;cone(up,.025,.1,TT,x,-.05,z,Math.PI,0,0)}
// sangre: manchas en el cuerpo y en la boca
const R=dsRnd(7);for(let i=0;i<26;i++){const x=-1.6+R()*3.4,ang=(R()*2-1)*2.4,r=ry(x);const cy=Math.cos(ang)*r*.97,cz=Math.sin(ang)*r*.8;const big=R()<.3;const q=sph(root,big?.09+R()*.07:.035+R()*.045,R()<.5?B1:(R()<.5?B2:B3),x,cy,cz,1.2+R()*.9,.22,1+R()*.5);q.rotation.x=ang}
for(let i=0;i<9;i++){const x=1.25+R()*.7,z=(R()*2-1)*.3;sph(root,.06+R()*.06,B2,x,-.32+R()*.06,z,1.3,.4,1)}
const drips=[];for(let i=0;i<7;i++){const hh=.25+R()*.35,d=new THREE.Mesh(new THREE.CylinderGeometry(.018,.01,hh,5),B1);const x=.55+R()*.55,z=(R()*2-1)*.28;d.position.set(x,-.16-hh/2,z);jaw.add(d);drips.push(d);sph(jaw,.03,B2,x,-.16-hh,z)}
// 4 patas musculosas con garras (sin tenis)
const legs=[[.75,1],[.75,-1],[-.85,1],[-.85,-1]].map(([x,k],i)=>{const hip=new THREE.Group();hip.position.set(x,-.38,k*.42);root.add(hip);sph(hip,.22,SKS,0,-.05,0,1.1,1.2,1);
const th=new THREE.Mesh(new THREE.CylinderGeometry(.17,.12,.62,12),SKS);th.position.y=-.31;hip.add(th);sph(hip,.19,SKS,.04,-.22,0,1,1.4,.9);
const kn=new THREE.Group();kn.position.y=-.62;hip.add(kn);sph(kn,.12,SKS,0,0,0);const sh=new THREE.Mesh(new THREE.CylinderGeometry(.11,.085,.6,10),SKS);sh.position.y=-.3;kn.add(sh);
const ft=new THREE.Group();ft.position.y=-.6;kn.add(ft);sph(ft,.13,BE,.1,-.03,0,1.6,.5,1);for(let j=-1;j<=1;j++){const t=new THREE.Group();t.position.set(.26,-.04,j*.07);t.rotation.y=-j*.3;ft.add(t);sph(t,.045,BE,.04,0,0,1.6,.8,.9);cone(t,.03,.12,CL,.14,-.01,0,0,0,-Math.PI/2)}
for(let j=0;j<3;j++)sph(i%2?kn:hip,.05+R()*.05,R()<.5?B1:B2,.1,-.15-R()*.3,k*.08,1,1.4,.5);return{hip,kn,ft,ph:i==0||i==3?0:Math.PI}});
g.traverse&&g.traverse(q=>{if(q.isMesh)q.castShadow=true});g.scale.setScalar(1.15);
function anim(t,mode,atk,dt){const sw=mode==='swim',wk=mode==='walk';tail.rotation.y=Math.sin(t*(sw?6:3))*.45;dor.rotation.x=Math.sin(t*3)*.03;pecs.forEach((p,i)=>p.rotation.x=Math.sin(t*4+i)*.15);root.rotation.y=sw?Math.sin(t*3)*.08:0;
jaw.rotation.z=-(atk>0?.55*atk:.08+Math.abs(Math.sin(t*.8))*.06);drips.forEach((d,i)=>d.scale.y=1+Math.sin(t*2+i)*.12);
legs.forEach(L=>{const o=t*(sw?7:wk?6:1.5)+L.ph;if(sw){L.hip.rotation.z=1.1+Math.sin(o)*.45;L.kn.rotation.z=-.9+Math.cos(o)*.4;L.ft.rotation.z=.4}else{L.hip.rotation.z=(wk?Math.sin(o)*.55:0);L.kn.rotation.z=wk?-Math.max(0,Math.cos(o))*.6:0;L.ft.rotation.z=0}});root.position.y=sw?0:1.72+(wk?Math.abs(Math.sin(t*6))*.06:Math.sin(t*1.5)*.02)}
anim(0,'walk',0,0);return{g,anim,root,jaw}}
/* ===== mundo ===== */
function dsBuild(){if(dsLagSc){dsSc=dsLagSc;dsSh=dsLagSh;dsWat=dsLagW;return}dsSc=new THREE.Scene();dsSc.background=new THREE.Color('#8fd0f0');dsSc.fog=new THREE.Fog('#a8dcf0',30,120);dsCam=new THREE.PerspectiveCamera(62,1,.1,400);
dsSc.add(new THREE.HemisphereLight('#dff4ff','#1e4a5a',.9));const sun=new THREE.DirectionalLight('#fff3dd',1.05);sun.position.set(20,40,10);dsSc.add(sun);
const W=new THREE.Mesh(new THREE.PlaneGeometry(500,500,1,1),new THREE.MeshStandardMaterial({color:'#1f6e86',roughness:.15,metalness:.35,transparent:true,opacity:.86}));W.rotation.x=-Math.PI/2;dsSc.add(W);dsWat=W;
const fl=new THREE.Mesh(new THREE.PlaneGeometry(500,500),new THREE.MeshStandardMaterial({color:'#0a2a36',roughness:1}));fl.rotation.x=-Math.PI/2;fl.position.y=-4;dsSc.add(fl);
const R=dsRnd(3),RK=new THREE.MeshStandardMaterial({color:'#6b6a62',roughness:.95}),RK2=new THREE.MeshStandardMaterial({color:'#55584e',roughness:.95}),GR=new THREE.MeshStandardMaterial({color:'#4f8a3a',roughness:.9});
for(let i=0;i<46;i++){const a=i/46*6.283,d=70+R()*25,x=Math.cos(a)*d+40,z=Math.sin(a)*d;const h=6+R()*22;const r=new THREE.Mesh(new THREE.DodecahedronGeometry(5+R()*8,1),i%2?RK:RK2);r.position.set(x,h*.3,z);r.scale.set(1,h/8,1);dsSc.add(r);if(R()<.6){const t=new THREE.Mesh(new THREE.ConeGeometry(2.5+R()*2,4+R()*3,7),GR);t.position.set(x,h*.3+h*.55,z);dsSc.add(t)}}
for(let i=0;i<14;i++){const p=new THREE.Group();const x=-10+R()*110,z=(R()<.5?-1:1)*(14+R()*20);const tr=new THREE.Mesh(new THREE.CylinderGeometry(.15,.25,5,7),new THREE.MeshStandardMaterial({color:'#7a5a3a'}));tr.position.y=2.5;tr.rotation.z=(R()-.5)*.4;p.add(tr);for(let j=0;j<6;j++){const l=new THREE.Mesh(new THREE.ConeGeometry(.3,2.4,4),GR);l.position.set(Math.cos(j)*.9,5,Math.sin(j)*.9);l.rotation.set(Math.sin(j)*1.2,0,Math.cos(j)*1.2);p.add(l)}const is=new THREE.Mesh(new THREE.SphereGeometry(2.6,12,8),new THREE.MeshStandardMaterial({color:'#d8c896'}));is.scale.y=.25;p.add(is);p.position.set(x,0,z);dsSc.add(p)}
dsSh=mkShark();dsSc.add(dsSh.g);dsSh.x=0;dsSh.z=-18;try{wvReg(dsSh,'mko')}catch(e){}dsSh.st='patrol';dsSh.a=0;dsSh.atk=0;dsSh.yaw=0;dsLagSc=dsSc;dsLagSh=dsSh;dsLagW=dsWat}
function dsClearLv(){if(dsRoom&&dsRoom.parent)dsRoom.parent.remove(dsRoom);dsRoom=null;dsPl.forEach(p=>dsSc.remove(p.g));dsPl=[];if(dsGoalG){dsSc.remove(dsGoalG);dsGoalG=null}}
function dsMkPlat(x,z,r,kind){const g=new THREE.Group();const ST=new THREE.MeshStandardMaterial({color:kind=='sink'?'#9a8f7e':'#8b8578',roughness:.9}),TP=new THREE.MeshStandardMaterial({color:kind=='sink'?'#b8ad98':'#a49c8a',roughness:.85});
const col=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.08,6,22),ST);col.position.y=-3;g.add(col);const top=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.14,22),TP);top.position.y=-.07;g.add(top);
const ms=new THREE.MeshStandardMaterial({color:'#4f7a3a',roughness:1});for(let i=0;i<5;i++){const a=i*1.3+r,m=new THREE.Mesh(new THREE.SphereGeometry(.18+Math.random()*.12,8,6),ms);m.scale.y=.35;m.position.set(Math.cos(a)*r*.85,-.02,Math.sin(a)*r*.85);g.add(m)}
if(kind=='safe'){const BK=new THREE.MeshStandardMaterial({color:'#0c0c0c',roughness:.6});[-.5,0,.5].forEach(o=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.12,.03,Math.sqrt(Math.max(.01,r*r-(o*r)*(o*r)))*2*.95),BK);s.position.set(o*r,.005,0);g.add(s)});const rg=new THREE.Mesh(new THREE.TorusGeometry(r*.97,.05,6,32),BK);rg.rotation.x=Math.PI/2;rg.position.y=.0;g.add(rg)}
if(kind=='sink'){const CR=new THREE.MeshStandardMaterial({color:'#5e554a'});for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(r*1.1,.02,.04),CR);c.position.y=.005;c.rotation.y=i*.8+.3;g.add(c)}}
g.position.set(x,.5,z);dsSc.add(g);return{g,x,z,r,kind,y:.5,t0:0}}
function dsLoadLv(i){dsClearLv();dsLv=i;const L=(dsStory?DS_LAB:DS_LV)[i],R=dsRnd(11+i*7);let x=0,z=0;dsPl.push((dsStory?dsMkPlatLab:dsMkPlat)(0,0,2.3,'start'));let px=0,pr=2.3;
for(let k=0;k<L.n;k++){const r=L.r[0]+R()*(L.r[1]-L.r[0]),gap=L.g[0]+R()*(L.g[1]-L.g[0]);z=Math.max(-7,Math.min(7,z+(R()*2-1)*L.zz));const dz=z-dsPl[dsPl.length-1].z;const dx=Math.sqrt(Math.max(.5,Math.pow(pr+gap+r,2)-dz*dz));x=px+dx;
const sink=L.sink&&k>0&&R()<L.sink;const p=(dsStory?dsMkPlatLab:dsMkPlat)(x,z,r,sink?'sink':(L.sink?'safe':'stone'));if(sink){p.cy=L.cyc;p.t0=R()*(L.cyc[0]+L.cyc[1])}dsPl.push(p);px=x;pr=r}
const gl=dsPl[dsPl.length-1];const gx=px+pr+2+2.4;const G=(dsStory?dsMkPlatLab:dsMkPlat)(gx,z,2.4,'goal');dsPl.push(G);G.goal=true;
dsGoalG=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,3.2,8),new THREE.MeshStandardMaterial({color:'#dcdcdc',metalness:.6,roughness:.3}));pole.position.y=1.6;dsGoalG.add(pole);const flg=new THREE.Mesh(new THREE.BoxGeometry(1.1,.65,.04),new THREE.MeshStandardMaterial({color:'#52b43a',emissive:'#1a6a10',emissiveIntensity:.5}));flg.position.set(.58,2.8,0);dsGoalG.add(flg);
const ring=new THREE.Mesh(new THREE.TorusGeometry(2.2,.06,6,40),new THREE.MeshBasicMaterial({color:'#9dff7a'}));ring.rotation.x=Math.PI/2;ring.position.y=.06;dsGoalG.add(ring);dsGoalG.position.set(gx,.5,z);dsSc.add(dsGoalG);dsGoalG.userData.flg=flg;
dsP={x:0,z:0,y:.5,vy:0,gr:true,wat:false,spl:false};dsMon.x=dsMon.lx=0;dsMon.z=dsMon.lz=0;pyaw=0;ppitch=-.1;dsSh.st='patrol';dsSh.x=x*.5;dsSh.z=-16;dsAlertT=0;dsBusy=false;
if(dsStory){dsLabRoom(gx,z);dsMsg('🌊 PARTE '+(i+1)+'/3',L.txt,3.5)}else dsMsg('💦 NIVEL '+(i+1)+'/6',L.txt,3.5)}
function dsMsg(a,b,t){const e=$('dsM');if(!e)return;e.innerHTML='<b>'+a+'</b>'+(b?'<br><span>'+b+'</span>':'');e.style.opacity=1;dsMsgT=T+(t||2.5)}
/* ===== interfaz ===== */
function dsUI(){if($('dsUI'))return;const d=document.createElement('div');d.id='dsUI';d.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4;display:none;font-family:system-ui,sans-serif';
d.innerHTML='<div id="dsH" style="position:absolute;left:10px;top:10px;background:rgba(5,25,40,.75);color:#fff;padding:6px 10px;border-radius:10px;font-weight:800;font-size:14px;border:2px solid #3ac8ff"></div>'+
'<div id="dsX" style="position:absolute;right:10px;top:10px;pointer-events:auto;background:rgba(160,30,30,.9);color:#fff;padding:8px 12px;border-radius:10px;font-weight:800">✕ Salir</div>'+
'<div id="dsM" style="position:absolute;left:50%;top:22%;transform:translateX(-50%);text-align:center;color:#fff;text-shadow:0 2px 6px #000;font-size:26px;transition:opacity .4s;opacity:0;width:90%"></div>'+
'<div id="dsJ" style="position:absolute;right:18px;bottom:26px;width:96px;height:96px;border-radius:50%;background:rgba(40,160,230,.9);color:#fff;font:bold 15px system-ui;display:flex;align-items:center;justify-content:center;text-align:center;pointer-events:auto;touch-action:none;box-shadow:0 0 18px rgba(120,220,255,.8)">⬆<br>SALTAR</div>';
(WR||document.body).appendChild(d);$('dsJ').addEventListener('pointerdown',e=>{e.preventDefault();dsJumpQ=true});$('dsX').addEventListener('click',()=>dsExit());
try{document.addEventListener('keydown',e=>{if(dsOn&&(e.key===' '||e.code==='Space')){e.preventDefault();dsJumpQ=true}})}catch(e){}}
function startDS(){dsUI();dsStory=false;dsBuild();if(dsMon&&dsMon.g.parent!==dsSc){if(dsMon.g.parent)dsMon.g.parent.remove(dsMon.g);dsSc.add(dsMon.g)}if(!AC||!on)try{audioToggle()}catch(e){}$('menu').style.display='none';$('dsUI').style.display='block';dsOn=true;dsWin=false;dsDead=0;
if(!dsMon){dsMon=mkChar('#52b43a',0,0,'mk');chars=chars.filter(q=>q!==dsMon);dsMon.mode='none';dsMon.cosMine=true;if(dsMon.g.parent)dsMon.g.parent.remove(dsMon.g);dsSc.add(dsMon.g)}let best=0;try{best=+localStorage.getItem('mm_ds')||0}catch(e){}dsLoadLv(0);
if(best>0)setTimeout(()=>{if(dsOn&&dsLv==0)dsMsg('💦 DON\'T SPLASH','Tu mejor récord: nivel '+best+'/6',2.5)},3800)}
function dsExit(){dsOn=false;dsStory=false;if($('dsUI'))$('dsUI').style.display='none';$('menu').style.display='flex';CAP.textContent=''}
/* ===== bucle ===== */
function dsGround(x,z){let best=null;dsPl.forEach(p=>{if(p.y<0)return;const d=Math.hypot(x-p.x,z-p.z);if(d<p.r+.18&&(!best||p.y>best.y))best=p});return best}
function dsLoop(dt){if(!dsSc)return;const P=dsP,Q=dsMon;
// plataformas que se hunden
dsPl.forEach(p=>{if(p.kind!=='sink')return;const c0=p.cy[0],c1=p.cy[1],cy=c0+c1,t=(T+p.t0)%cy;let y=.5,sh=0;if(t<c0){if(t>c0-.9)sh=1}else{const u=t-c0;y=u<.5?.5-1.6*(u/.5):u>c1-.5?.5-1.6*((c1-u)/.5):-1.1}p.y=y;p.g.position.y=y;p.g.position.x=p.x+(sh?Math.sin(T*55)*.05:0)});
if(dsGoalG){dsGoalG.userData.flg.rotation.y=Math.sin(T*3)*.25;dsGoalG.children[2].material.opacity=.6+Math.sin(T*4)*.3}
// jugador
if(!dsBusy){let jx=input.jx,jy=input.jy;if(keys.w||keys.arrowup)jy=1;if(keys.s||keys.arrowdown)jy=-1;if(keys.d)jx=1;if(keys.a)jx=-1;if(keys.arrowleft)pyaw+=dt*2.2;if(keys.arrowright)pyaw-=dt*2.2;const l=Math.hypot(jx,jy);if(l>1){jx/=l;jy/=l}
const sp=P.wat?1.9:4.4,ox=P.x,oz=P.z;P.x+=(Math.cos(pyaw)*jy+Math.sin(pyaw)*jx)*sp*dt;P.z+=(-Math.sin(pyaw)*jy+Math.cos(pyaw)*jx)*sp*dt;
// chocar con columnas si estás abajo
dsPl.forEach(p=>{if(p.y<0)return;const d=Math.hypot(P.x-p.x,P.z-p.z);if(d<p.r+.25&&P.y<p.y-.3){const a=Math.atan2(P.z-p.z,P.x-p.x);P.x=p.x+Math.cos(a)*(p.r+.25);P.z=p.z+Math.sin(a)*(p.r+.25)}});
if(dsJumpQ){dsJumpQ=false;if(P.gr){P.vy=7.8;P.gr=false;tone(420,760,.12,'square',.04)}else if(P.wat){P.vy=6.4;P.wat=false;tone(300,600,.12,'square',.04);dsSplash(P.x,P.z,.6)}}
P.vy-=20*dt;P.y+=P.vy*dt;const gp=dsGround(P.x,P.z);if(gp&&P.vy<=0&&P.y<=gp.y+.02&&P.y>gp.y-.45){P.y=gp.y;P.vy=0;P.gr=true;P.wat=false;if(gp.goal&&!dsBusy)dsNext()}else{P.gr=false;if(gp&&P.gr===false&&P.y<gp.y&&gp.y>=0&&P.y>gp.y-.45){}}
if(P.gr&&gp&&gp.kind==='sink'&&gp.y<.45)P.y=gp.y;
if(P.y<=0&&P.vy<=0&&!(gp&&gp.y>=0&&P.y>gp.y-.45)){if(!P.wat){P.wat=true;dsSplash(P.x,P.z,1);dsAlert()}P.y=-.35;P.vy=0;P.gr=false}
if(P.wat)dsAlertT=T+4;
Q.x=P.x;Q.z=P.z;Q.walking=l>.1;if(l>.1)Q.yaw=Q.tyaw=pyaw}
try{pose(Q,dt)}catch(e){}Q.g.position.y=P.y+(P.wat?Math.sin(T*3)*.05:0);
// tiburón
dsShark(dt);
// efectos
dsFx=dsFx.filter(f=>{f.t+=dt;if(f.ring){f.m.scale.setScalar(1+f.t*4);f.m.material.opacity=Math.max(0,.8-f.t*1.2);if(f.t>.8){dsSc.remove(f.m);return false}return true}f.vy-=14*dt;f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;f.m.position.y+=f.vy*dt;if(f.m.position.y<-.2||f.t>2){dsSc.remove(f.m);return false}return true});
// cámara
if(dsStory&&pov){const mv=Q.walking&&P.gr,eh=Q.g.position.y+1.55+(mv?Math.sin(T*10)*.05:0);Q.g.visible=false;dsCam.position.set(P.x+Math.cos(pyaw)*.1,eh,P.z-Math.sin(pyaw)*.1);dsCam.lookAt(P.x+Math.cos(pyaw)*5,eh+Math.tan(ppitch)*5,P.z-Math.sin(pyaw)*5)}else{if(!dsBusy)Q.g.visible=true;const far=6.8,cy=P.y+3.6+ppitch*-4;const V=new THREE.Vector3(P.x-Math.cos(pyaw)*far,Math.max(1.2,cy),P.z+Math.sin(pyaw)*far);dsCam.position.lerp(V,Math.min(1,dt*6));dsCam.lookAt(P.x+Math.cos(pyaw)*2,P.y+1,P.z-Math.sin(pyaw)*2);}
const w=WR.clientWidth,h=WR.clientHeight;dsCam.aspect=w/h;dsCam.fov=dsCam.aspect<1?78:60;dsCam.updateProjectionMatrix();
if(dsStory)dsLabAnim(dt);$('dsH').textContent=(dsStory?'🌊 LA INUNDACIÓN · Parte '+(dsLv+1)+'/3':'💦 DON\'T SPLASH · Nivel '+(dsLv+1)+'/6')+' · 💀 '+dsDead+(P.wat?' · 🌊 ¡ESTÁS EN EL AGUA! ¡SALTA!':(dsSh.st==='hunt'?' · 🦈 Mako te busca…':''));
if(dsMsgT&&T>dsMsgT){dsMsgT=0;$('dsM').style.opacity=0}
if(shake>0){dsCam.position.x+=(Math.random()-.5)*shake*.4;dsCam.position.y+=(Math.random()-.5)*shake*.4;shake=Math.max(0,shake-dt*1.5)}
try{mkUpd()}catch(e){}R.render(dsSc,dsCam)}
function dsAlert(){if(dsSh.st!=='hunt'){dsSh.st='hunt';tone(90,45,1.2,'sawtooth',.09);noise(.6,.25,500);dsMsg('🦈 ¡TOCASTE EL AGUA!','Mako ya viene… ¡sube a una plataforma!',2)}}
function dsSplash(x,z,k){const M=new THREE.MeshBasicMaterial({color:'#e8f8ff',transparent:true,opacity:.8});const r=new THREE.Mesh(new THREE.RingGeometry(.4,.55,28),M);r.rotation.x=-Math.PI/2;r.position.set(x,.03,z);dsSc.add(r);dsFx.push({m:r,ring:1,t:0});
for(let i=0;i<Math.round(14*k);i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.06+Math.random()*.06,6,4),new THREE.MeshBasicMaterial({color:'#d8f2ff'}));d.position.set(x,.1,z);dsSc.add(d);const a=Math.random()*6.283,s=1+Math.random()*2.5;dsFx.push({m:d,vx:Math.cos(a)*s,vz:Math.sin(a)*s,vy:3+Math.random()*4,t:0})}noise(.35*k,.3,2500)}
function dsShark(dt){const S=dsSh,P=dsP;S.atk=Math.max(0,S.atk-dt*1.5);let mode='swim',ty=-.55,spd=0,tx=S.x,tz=S.z;
const GL=S.wv&&!S.wv.off;if(S.st==='patrol'){S.a+=dt*.25;tx=P.x+8+Math.cos(S.a)*(dsStory?12:22);tz=Math.sin(S.a)*(dsStory?7:18);spd=3.2;ty=GL?-1.9:-1.25}
else if(S.st==='hunt'){if(P.wat){tx=P.x;tz=P.z;spd=5.6}else{tx=P.x+Math.cos(T*.9)*4;tz=P.z+Math.sin(T*.9)*4;spd=3.6;if(T>dsAlertT){S.st='patrol'}}ty=GL?-.95:-.5}
else if(S.st==='bite'){spd=0;ty=GL?-.5:-.15;S.atk=1}
const dx=tx-S.x,dz=tz-S.z,d=Math.hypot(dx,dz);if(d>.05&&spd>0){const ty_=Math.atan2(dz,dx);let da=ty_-S.yaw;while(da>Math.PI)da-=6.283;while(da<-Math.PI)da+=6.283;S.yaw+=da*Math.min(1,dt*3);S.x+=Math.cos(S.yaw)*Math.min(spd*dt,d);S.z+=Math.sin(S.yaw)*Math.min(spd*dt,d)}
// no subirse a las plataformas
dsPl.forEach(p=>{const dd=Math.hypot(S.x-p.x,S.z-p.z),rr=p.r+1.1;if(dd<rr&&p.y>-.5){const a=Math.atan2(S.z-p.z,S.x-p.x);S.x=p.x+Math.cos(a)*rr;S.z=p.z+Math.sin(a)*rr}});
if(dsStory){S.z=Math.max(-9.5,Math.min(9.5,S.z))}S.y=(S.y==null?ty:S.y+(ty-S.y)*Math.min(1,dt*2.5));S.g.position.set(S.x,S.y,S.z);S.g.rotation.y=-S.yaw;S.anim(T,mode,S.atk,dt);
if(S.st==='hunt'&&P.wat&&!dsBusy&&Math.hypot(S.x-P.x,S.z-P.z)<2.2)dsCaught()}
async function dsCaught(){dsBusy=true;dsSh.st='bite';if(dsSh.wv){dsSh.wvHold=true;dsSh.wv.kill=true;try{wvPlay(dsSh,'Kill',true)}catch(e){}}dsDead++;shake=1.4;tone(120,40,.8,'sawtooth',.1);noise(.5,.4,900);
for(let i=0;i<26;i++){const d=new THREE.Mesh(new THREE.SphereGeometry(.07+Math.random()*.08,6,4),new THREE.MeshBasicMaterial({color:Math.random()<.5?'#8a0a0e':'#c0141a'}));d.position.set(dsP.x,.3,dsP.z);dsSc.add(d);const a=Math.random()*6.283,s=1+Math.random()*3;dsFx.push({m:d,vx:Math.cos(a)*s,vz:Math.sin(a)*s,vy:3+Math.random()*5,t:0})}
dsMon.g.visible=false;dsMsg('🦈 ¡MAKO TE ATRAPÓ!','Volviendo al principio del nivel…',2.6);await sleep(2.4);dsSh.wvHold=false;if(!dsOn)return;dsMon.g.visible=true;dsSh.st='patrol';dsSh.x=dsP.x+20;dsSh.z=-16;dsLoadLv(dsLv)}
async function dsNext(){dsBusy=true;tone(520,1040,.3,'triangle',.06);setTimeout(()=>tone(780,1560,.3,'triangle',.06),180);try{const b=+localStorage.getItem('mm_ds')||0;if(dsLv+1>b)localStorage.setItem('mm_ds',dsLv+1)}catch(e){}
if(dsStory&&dsLv>=DS_LAB.length-1){s7dEnd();return}if(dsStory){const T2=['⏳ «¡Bien! Esa compuerta aguantará un rato… pero el agua sigue subiendo.»','⏳ «Ya casi. El ducto de escape está en el último cuarto.»'][dsLv]||'';dsMsg('✅ ¡PARTE '+(dsLv+1)+' SUPERADA!',T2,3);await sleep(3.2);if(!dsOn)return;dsLoadLv(dsLv+1);return}if(dsLv>=DS_LV.length-1){dsWin=true;dsMsg('🏆 ¡GANASTE DON\'T SPLASH!','Cruzaste los 6 niveles sin que Mako te comiera. 💀 Caídas: '+dsDead,6);await sleep(6);if(dsOn)dsExit();return}
dsMsg('✅ ¡NIVEL '+(dsLv+1)+' SUPERADO!','',1.6);await sleep(1.8);if(!dsOn)return;dsLoadLv(dsLv+1)}
/* música: laguna tranquila que se pone tensa cuando el tiburón te busca */
function dsBpm(){return dsSh&&dsSh.st!=='patrol'?132:104}
function dsStep(s,t,d,I){const bar=Math.floor(mus.step/16)%4,R0=50,r=R0+[0,5,7,3][bar];const hunt=dsSh&&dsSh.st!=='patrol';
if(!hunt){if(s%4==0)mt(t,mf(r-12),mf(r-12),d*3,'sine',.12);const AR=[0,7,12,16,12,7,4,7];if(s%2==0)mt(t,mf(r+12+AR[(s/2)%8]),mf(r+12+AR[(s/2)%8]),d*1.6,'triangle',.05);if(s==6||s==14)mn(t,.03,.05,6000,'highpass');const ML=[19,0,17,0,16,0,14,0,12,0,14,0,16,0,0,0];if(ML[s]&&bar%2==0)mt(t,mf(R0+ML[s]+12),mf(R0+ML[s]+12)*1.003,d*1.8,'sine',.05)}
else{if(s%4==0)mt(t,150,40,.2,'sine',.35);if(s==0||s==10)taiko(t,.6,52);if(s%2==1)mn(t,.03,.06,7000,'highpass');mt(t,mf(r-12),mf(r-12)*(s%2?1.06:1),d*.9,'sawtooth',.06,600);if(s%8==0)mt(t,mf(r+13),mf(r+12),d*4,'sawtooth',.04,1400)}}

/* ===== TEMPORADA 7 · capítulo 4: LA INUNDACIÓN (usa el motor de Don't Splash con un laboratorio inundado) ===== */
function dsBuildLab(){if(dsLabSc)return;const S=new THREE.Scene();S.background=new THREE.Color('#0b1418');S.fog=new THREE.Fog('#0f1c22',12,60);if(!dsCam)dsCam=new THREE.PerspectiveCamera(62,1,.1,400);
S.add(new THREE.HemisphereLight('#cfe6ff','#0e2228',.7));const d=new THREE.DirectionalLight('#e8f4ff',.45);d.position.set(10,30,5);S.add(d);
const al=new THREE.PointLight('#ff2020',0,30);al.position.set(0,6,0);S.add(al);
const W=new THREE.Mesh(new THREE.PlaneGeometry(400,60),new THREE.MeshStandardMaterial({color:'#1c4650',roughness:.12,metalness:.45,transparent:true,opacity:.9}));W.rotation.x=-Math.PI/2;W.position.x=60;S.add(W);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(400,60),new THREE.MeshStandardMaterial({color:'#2a3438',roughness:1}));fl.rotation.x=-Math.PI/2;fl.position.set(60,-3,0);S.add(fl);
const sh=mkShark();S.add(sh.g);sh.x=0;sh.z=-8;try{wvReg(sh,'mko')}catch(e){}sh.st='patrol';sh.a=0;sh.atk=0;sh.yaw=0;
dsLabSc=S;dsLabSh=sh;dsLabW=W;dsLabFx={al,deb:[],leaks:[]}}
function dsLabRoom(gx,gz){const S=dsLabSc,G=new THREE.Group();S.add(G);dsRoom=G;const x0=-6,x1=gx+6,L=x1-x0,cx=(x0+x1)/2,HZ=11,H=7.5;
const WM=new THREE.MeshStandardMaterial({color:'#cfd6dc',roughness:.8}),ST=new THREE.MeshStandardMaterial({color:'#3a4048',roughness:.6}),PI=new THREE.MeshStandardMaterial({color:'#6a7a84',metalness:.7,roughness:.35}),LT=new THREE.MeshBasicMaterial({color:'#e8f6ff'});
[-1,1].forEach(k=>{const w=new THREE.Mesh(new THREE.BoxGeometry(L,H,.4),WM);w.position.set(cx,H/2-3,k*HZ);G.add(w);const s=new THREE.Mesh(new THREE.BoxGeometry(L,.25,.45),ST);s.position.set(cx,1.4,k*(HZ-.01));G.add(s);
const p=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,L,10),PI);p.rotation.z=Math.PI/2;p.position.set(cx,5.6,k*(HZ-.5));G.add(p);
for(let i=0;i<Math.floor(L/9);i++){const x=x0+4+i*9+Math.random()*3;const st=new THREE.Mesh(new THREE.CylinderGeometry(.06,.14,5.6,8,1,true),new THREE.MeshBasicMaterial({color:'#9fd8e8',transparent:true,opacity:.45}));st.position.set(x,2.8,k*(HZ-.6));G.add(st);dsLabFx.leaks.push({m:st,x,z:k*(HZ-.6),t:Math.random()})}
for(let i=0;i<Math.floor(L/7);i++){const win=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.4,.06),new THREE.MeshStandardMaterial({color:'#2a5a68',transparent:true,opacity:.55,roughness:.05}));win.position.set(x0+3+i*7,3.4,k*(HZ-.22));G.add(win)}});
[x0,x1].forEach((x,i)=>{const w=new THREE.Mesh(new THREE.BoxGeometry(.4,H,HZ*2),WM);w.position.set(x,H/2-3,0);G.add(w)});
const door=new THREE.Mesh(new THREE.BoxGeometry(.2,3.2,2.6),new THREE.MeshStandardMaterial({color:'#7a8690',metalness:.7,roughness:.3}));door.position.set(x1-.25,2.1,gz);G.add(door);const dl=new THREE.Mesh(new THREE.BoxGeometry(.05,.4,1.4),new THREE.MeshBasicMaterial({color:'#20ff40'}));dl.position.set(x1-.37,4,gz);G.add(dl);
const ce=new THREE.Mesh(new THREE.BoxGeometry(L,.3,HZ*2),new THREE.MeshStandardMaterial({color:'#2a3036'}));ce.position.set(cx,H-3,0);G.add(ce);dsLabFx.pan=[];for(let x=x0+3;x<x1-2;x+=4)for(const z of[-5,5]){const pn=new THREE.Mesh(new THREE.BoxGeometry(2.2,.06,.9),LT.clone());pn.position.set(x,H-3.2,z);G.add(pn);dsLabFx.pan.push(pn)}
const R=dsRnd(5+dsLv);dsLabFx.deb=[];const DB=[new THREE.MeshStandardMaterial({color:'#f2efe6'}),new THREE.MeshStandardMaterial({color:'#2a5aa0'}),new THREE.MeshStandardMaterial({color:'#8a6a46'}),new THREE.MeshStandardMaterial({color:'#3a3a3a'})];
for(let i=0;i<Math.floor(L*.9);i++){const k=Math.floor(R()*4);const m=new THREE.Mesh(k==0?new THREE.BoxGeometry(.3,.01,.4):k==1?new THREE.CylinderGeometry(.25,.25,.7,10):k==2?new THREE.BoxGeometry(.5,.3,.5):new THREE.BoxGeometry(.5,.08,.5),DB[k]);let x,z,ok=false;for(let t=0;t<8&&!ok;t++){x=x0+2+R()*(L-4);z=(R()*2-1)*(HZ-1.5);ok=!dsPl.some(p=>Math.hypot(p.x-x,p.z-z)<p.r+.8)}if(!ok)continue;m.position.set(x,k==1?-.15:.02,z);if(k==1)m.rotation.z=Math.PI/2;m.rotation.y=R()*6;G.add(m);dsLabFx.deb.push({m,ph:R()*6,y0:m.position.y})}
const sg=new THREE.Mesh(new THREE.BoxGeometry(.05,.5,1.6),new THREE.MeshBasicMaterial({color:dsLv==2?'#ffb020':'#20ff40'}));sg.position.set(x1-.37,4.6,gz);G.add(sg);dsLabFx.al.position.set(cx,6,0)}
function dsMkPlatLab(x,z,r,kind){const g=new THREE.Group();const s=r*1.9;const MT=new THREE.MeshStandardMaterial({color:'#8a949c',metalness:.7,roughness:.35}),WT=new THREE.MeshStandardMaterial({color:'#e8ecef',roughness:.5}),BK=new THREE.MeshStandardMaterial({color:'#0c0c0c',roughness:.6}),YL=new THREE.MeshStandardMaterial({color:'#e8b020',roughness:.5});
if(kind==='start'||kind==='goal'){const top=new THREE.Mesh(new THREE.BoxGeometry(s,.16,s),MT);top.position.y=-.08;g.add(top);for(let i=-3;i<=3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(s*.98,.02,.05),BK);b.position.set(0,.005,i*s/7.5);g.add(b)}const col=new THREE.Mesh(new THREE.BoxGeometry(.4,4,.4),MT);col.position.y=-2.1;g.add(col);[-1,1].forEach(k=>{const rl=new THREE.Mesh(new THREE.BoxGeometry(s,.06,.06),YL);rl.position.set(0,.9,k*s/2);g.add(rl);const pst=new THREE.Mesh(new THREE.BoxGeometry(.06,.9,.06),YL);pst.position.set(-s/2+.1,.45,k*s/2);g.add(pst)})}
else if(kind==='sink'){if(Math.random()<.55){const c=new THREE.Mesh(new THREE.BoxGeometry(s*.92,.75,s*.92),new THREE.MeshStandardMaterial({color:'#9a7a4e',roughness:.85}));c.position.y=-.37;g.add(c);[-1,1].forEach(k=>{const p=new THREE.Mesh(new THREE.BoxGeometry(s*.94,.08,.1),new THREE.MeshStandardMaterial({color:'#6a5236'}));p.position.set(0,-.1,k*s*.3);g.add(p)})}else{const b=new THREE.Mesh(new THREE.CylinderGeometry(r*.92,r*.92,.8,16),new THREE.MeshStandardMaterial({color:'#2a6ab0',roughness:.5}));b.position.y=-.4;g.add(b);const ri=new THREE.Mesh(new THREE.TorusGeometry(r*.85,.04,6,24),new THREE.MeshStandardMaterial({color:'#1a4a80'}));ri.rotation.x=Math.PI/2;ri.position.y=0;g.add(ri)}}
else{const top=new THREE.Mesh(new THREE.BoxGeometry(s,.1,s*.75),WT);top.position.y=-.05;g.add(top);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.08,3,.08),MT);l.position.set(a*s*.44,-1.55,b*s*.33);g.add(l)});
if(kind==='safe'){for(let i=-2;i<=2;i++){const st=new THREE.Mesh(new THREE.BoxGeometry(.14,.012,s*.74),BK);st.position.set(i*s/5.5,.006,0);g.add(st)}}
const R=Math.random;if(R()<.6){const mc=new THREE.Group();mc.position.set(s*.25,0,-s*.15);g.add(mc);const bs=new THREE.Mesh(new THREE.BoxGeometry(.25,.05,.2),BK);mc.add(bs);const ar=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.35,6),BK);ar.position.y=.18;ar.rotation.z=.3;mc.add(ar);const tb=new THREE.Mesh(new THREE.CylinderGeometry(.04,.05,.18,8),MT);tb.position.set(-.05,.36,0);tb.rotation.z=.5;mc.add(tb)}
for(let i=0;i<3;i++)if(R()<.6){const fk=new THREE.Mesh(new THREE.CylinderGeometry(.05,.09,.22,10),new THREE.MeshStandardMaterial({color:['#3aff6a','#ff5a3a','#5ab0ff'][i],transparent:true,opacity:.75}));fk.position.set(-s*.3+i*.18,.11,s*.18);g.add(fk)}
if(R()<.4){const mo=new THREE.Mesh(new THREE.BoxGeometry(.5,.35,.05),new THREE.MeshStandardMaterial({color:'#202428'}));mo.position.set(0,.25,-s*.28);g.add(mo);const scr=new THREE.Mesh(new THREE.PlaneGeometry(.44,.28),new THREE.MeshBasicMaterial({color:'#3aa0ff'}));scr.position.set(0,.25,-s*.28+.03);g.add(scr)}}
g.position.set(x,.5,z);dsSc.add(g);return{g,x,z,r,kind,y:.5,t0:0}}
function dsLabAnim(dt){const F=dsLabFx;if(!F)return;F.al.intensity=Math.max(0,Math.sin(T*4))*1.6;if(F.pan)F.pan.forEach((p,i)=>{p.visible=!(i%5==2&&Math.sin(T*11+i)>.5)});F.deb.forEach(d=>{d.m.position.y=d.y0+Math.sin(T*1.5+d.ph)*.04;d.m.rotation.y+=dt*.05});
F.leaks.forEach(l=>{l.t+=dt;if(l.t>.35){l.t=0;try{const r=new THREE.Mesh(new THREE.RingGeometry(.2,.3,16),new THREE.MeshBasicMaterial({color:'#d8f2ff',transparent:true,opacity:.6}));r.rotation.x=-Math.PI/2;r.position.set(l.x,.03,l.z);dsSc.add(r);dsFx.push({m:r,ring:1,t:0})}catch(e){}}})}
async function gameS7d(){chapPick=61;try{localStorage.setItem('mm_cap',61)}catch(e){}try{capBtn()}catch(e){}dsUI();dsBuildLab();dsStory=true;dsSc=dsLabSc;dsSh=dsLabSh;dsWat=dsLabW;
$('menu').style.display='none';$('dsUI').style.display='block';dsOn=true;dsWin=false;dsDead=0;if(!AC||!on)try{audioToggle()}catch(e){}
if(!dsMon){dsMon=mkChar('#52b43a',0,0,'mk');chars=chars.filter(q=>q!==dsMon);dsMon.mode='none';dsMon.cosMine=true}if(dsMon.g.parent)dsMon.g.parent.remove(dsMon.g);dsSc.add(dsMon.g);
dsLoadLv(0);dsBusy=true;$('dsM').style.opacity=0;await sleep(.3);
for(const[a,b]of[['⏳ TEMPORADA 7 · CAPÍTULO 4','LA INUNDACIÓN'],['El Relojero te sacó de los backrooms…','…y te dejó en otra parte del laboratorio.'],['⏳ «El ladrón rompió las tuberías.»','«Todo el laboratorio se está INUNDANDO.»'],['⏳ «Y soltó algo en el agua…»','«No toques el agua. Por nada del mundo.»'],['🦈 MAKO','Si tocas el agua, viene por ti.']]){if(!dsOn)return;dsMsg(a,b,3);await sleep(3.1)}
if(!dsOn)return;dsBusy=false;dsMsg('🌊 PARTE 1/3',DS_LAB[0].txt,3.5)}
async function s7dEnd(){dsBusy=true;tone(520,1040,.3,'triangle',.06);for(const[a,b]of[['🚪 ¡Llegaste al ducto!','Te metiste justo cuando el agua llegaba al techo.'],['🦈 Mako golpeó la reja…','…pero ya no cabía.'],['⏳ «¡Lo lograste!»','«El ladrón está desesperado. Eso significa que estamos cerca.»'],['⏳ «Ya sé dónde se esconde.»','«Mañana… vamos por él.»']]){dsMsg(a,b,3);await sleep(3.2);if(!dsOn)return}
try{unlock('s7_4')}catch(e){}dsOn=false;dsStory=false;if($('dsUI'))$('dsUI').style.display='none';if(typeof gameS7t==='function'){await gameS7t();return}showMenu('⏳ TEMPORADA 7 · CAPÍTULO 4','LA INUNDACIÓN\nEl ladrón rompió las tuberías y el laboratorio se llenó de agua.\nSaltaste por mesas, cajas y barriles… sin tocar el agua, porque ahí te esperaba MAKO.\nLas cajas se hundían, las mesas con rayas negras aguantaban.\nLlegaste al ducto de escape justo a tiempo. 🌊🦈\nContinuará: Temporada 7 · Capítulo 5','Jugar otra vez',null)}
