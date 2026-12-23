/* ---------- TEMPORADA 8 · capítulo 2: LA TIENDA (centro comercial gigante, ~2 km² como el Iran Mall) ---------- */
var s8bRunOn=false,s8bSta=100,s8bRunB=null,TX11=27000,s8b=false,s8bGo=false,mall11=null,s8bHid=[],s8bFl=0,s8bWK=null,s8bVB=null,s8bEl=[],s8bRide=null,s8bMk=null,s8bMks=[],s8bParts=[],s8bGot=0,s8bFr=null,s8bSt=0,s8bGate=false,s8bSecOpen=false,s8bGateM=null,s8bSecM=null,s8bSwM=null,s8bPov0=true,s8bChase=false,s8bChaseT=0,s8bScrT=0,s8bNoiseT=0,s8bStores=[],s8bCh={},s8bMat=null,s8bSeg=null,s8bBuildQ=0,s8bRelocT=0;
const S8B_N=9,S8B_P=[-400,-300,-200,-100,0,100,200,300,400],S8B_CW=7,S8B_SD=10,S8B_G=840,S8B_O=420,S8B_FH=6,S8B_NP=5,S8B_NMK=14;
const S8B_TYPES={ropa:['MONO MODA','LIANA JEANS','SELVA STYLE','COCO WEAR','MANGO KIDS','TIKI FASHION'],zapatos:['GORILA SHOES','PATAS FELICES','TENIS SELVA'],juguetes:['TIKI TOYS','JUGUETES MONO','PELUCHES'],electronica:['JUNGLA TECH','MONO PHONE','GAMER SELVA'],farmacia:['FARMACIA BANANA','FARMACIA COCO'],libreria:['LIBROS SELVA','PAPELERÍA LIANA'],mascotas:['MASCOTAS PELUDAS','PECES Y MÁS'],arcade:['ARCADE MONO','MAQUINITAS'],cafe:['CAFÉ COCO','HELADOS MANGO','DONAS MONO'],lujo:['POLEX','LUIS POTÓN','PUCHO','PRADONA','CHAMEL','BANANA REPÚBLICA MONO'],super:['SÚPER MONO','MEGA SÚPER'],cine:['CINE SELVA','CINE MONO 3D'],muebles:['MUEBLES LIANA','HOGAR MONO'],gym:['GYM GORILA'],comida:['ZONA DE COMIDA'],depto:['DEPARTAMENTAL MONO','LIVERPOOL MONO']};
const S8B_SMALL=['ropa','ropa','ropa','zapatos','juguetes','electronica','farmacia','libreria','mascotas','arcade','cafe'],S8B_BIG=['super','cine','muebles','gym','comida','depto'];
function s8bI(x,z){const i=Math.floor(x+S8B_O),j=Math.floor(z+S8B_O);return(i<0||j<0||i>=S8B_G||j>=S8B_G)?-1:j*S8B_G+i}
function s8bFill(A,x0,z0,x1,z1,v){if(x0>x1){const t=x0;x0=x1;x1=t}if(z0>z1){const t=z0;z0=z1;z1=t}const a=Math.max(0,Math.ceil(x0+S8B_O)),b=Math.min(S8B_G,Math.ceil(x1+S8B_O)),c=Math.max(0,Math.ceil(z0+S8B_O)),d=Math.min(S8B_G,Math.ceil(z1+S8B_O));for(let z=c;z<d;z++){const r=z*S8B_G;for(let x=a;x<b;x++)A[r+x]=v}}
function s8bRnd(seed){let rs=seed%233280;return()=>{rs=(rs*9301+49297)%233280;return rs/233280}}
// (u,v) de una tienda -> mundo local
function s8bUV2(S,u,v){const c=Math.cos(S.ry),s=Math.sin(S.ry);return[S.ox+u*c+v*s,S.oz-u*s+v*c]}
function s8bRectUV(A,S,u0,v0,u1,v1,val){const a=s8bUV2(S,u0,v0),b=s8bUV2(S,u1,v1);s8bFill(A,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),val)}
/* ---------- plano ---------- */
function s8bPlan(){const R=s8bRnd(4242);s8bStores=[];s8bEl=[];
for(let a=0;a<S8B_N;a+=2)for(let b=0;b<S8B_N;b+=2){const sx=a<8?1:-1,sz=b<8?1:-1,ix=S8B_P[a],iz=S8B_P[b];s8bEl.push({a,b,cx:ix+sx*10,sz,zd:iz+sz*S8B_CW,sx,stx:ix+sx*14.5,stz:iz+sz*(S8B_CW-1.2),f:0,y:0,mv:false,tf:0,dir:1,cab:null,doors:null,i:Math.min(a,7),j:Math.min(b,7)})}
for(let f=0;f<3;f++)for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x0=S8B_P[i]+S8B_CW,x1=S8B_P[i+1]-S8B_CW,z0=S8B_P[j]+S8B_CW,z1=S8B_P[j+1]-S8B_CW;
// 4 lados: sur(ry=0, origen x0,z0), norte(ry=PI, origen x1,z1), oeste(ry=PI/2, origen x0,z1), este(ry=-PI/2, origen x1,z0)
const sides=[{ry:0,ox:x0,oz:z0,side:'S'},{ry:Math.PI,ox:x1,oz:z1,side:'N'},{ry:Math.PI/2,ox:x0,oz:z1,side:'W'},{ry:-Math.PI/2,ox:x1,oz:z0,side:'E'}];
sides.forEach(sd=>{let u=S8B_SD,g=0;const L=(x1-x0)-S8B_SD;while(u<L-5&&g++<40){let w=R()<.25?(R()<.5?18:24):(R()<.6?9:12);if(u+w>L)w=L-u;if(w<6)break;
let type=w>=18?S8B_BIG[(R()*S8B_BIG.length)|0]:S8B_SMALL[(R()*S8B_SMALL.length)|0];if(f==2&&w<18&&R()<.35)type='lujo';const nm=S8B_TYPES[type][(R()*S8B_TYPES[type].length)|0];
s8bStores.push({f,i,j,side:sd.side,ry:sd.ry,ox:sd.ox,oz:sd.oz,u0:u,u1:u+w,type,nm,k:s8bStores.length});u+=w}})}
// cuarto de seguridad: la última tienda del lado norte de la cuadra (7,7), piso 3
const cand=s8bStores.filter(S=>S.f===2&&S.i===7&&S.j===7&&S.side==='N');s8bSeg=cand.sort((p,q)=>p.u0-q.u0)[0]||cand[0];if(s8bSeg){s8bSeg.type='seg';s8bSeg.nm='SEGURIDAD'}}
function s8bLayout(S){const P=[],w=S.u1-S.u0,R=s8bRnd(S.k*31+7),t=S.type;const add=(u,v,du,dv,kind,blk,extra)=>P.push(Object.assign({u,v,du,dv,kind,blk:blk!==false},extra||{}));
const iu0=S.u0+2,iu1=S.u1-1.5,mid=(iu0+iu1)/2;
if(t==='ropa'||t==='depto'){for(let u=iu0+.5;u<iu1-.5;u+=3)for(const v of(t==='depto'?[3.5,6.3]:[4.6]))add(u,v,1,3,'rack')}
else if(t==='lujo'){for(let u=iu0+.5;u<iu1-.5;u+=3)add(u,4.6,1,3,'vitrina')}
else if(['zapatos','juguetes','farmacia','libreria'].includes(t)){for(const v of[3.3,6.1])add(mid,v,iu1-iu0-1,.9,'shelf',true,{c:t})}
else if(t==='super'){for(let v=2.8;v<8;v+=2.3)add(mid-1,v,iu1-iu0-4,.9,'shelf',true,{c:'super'});for(let q=0;q<3;q++)add(iu1-1-q*.9,1.8,0,0,'cart',false)}
else if(t==='electronica'){add(mid,4.2,iu1-iu0-2,1,'table',true,{c:'tech'});add(mid,9.3,0,0,'tvwall',false)}
else if(t==='mascotas'){add(mid,4.6,iu1-iu0-2,1,'tanks',true)}
else if(t==='arcade'){for(let u=iu0+.6;u<iu1-.4;u+=1.6){add(u,3,1,1,'cabinet');add(u,7.2,1,1,'cabinet')}}
else if(t==='cafe'||t==='comida'){for(let u=iu0+1;u<iu1-1;u+=3.1)for(const v of(t==='comida'?[3,5.6]:[4.3]))add(u,v,1.2,1.2,'tablec',false);if(t==='comida')for(let u=iu0+3;u<iu1-2;u+=6)add(u,8.2,4,.8,'stall',true,{nm:['TACOS','PIZZA','SUSHI','HOT DOGS','JUGOS','HAMBURGUESAS'][(R()*6)|0]})}
else if(t==='cine'){add(mid,3.8,5,.9,'ticket',true);add(mid,9.4,0,0,'screen',false);for(let u=iu0+1;u<iu1-1;u+=4)add(u,6.8,2.4,.6,'seats',false)}
else if(t==='muebles'){for(let u=iu0+1.5;u<iu1-1.5;u+=4.5){add(u,3.3,2.6,1,'sofa');add(u,6.6,2.2,2.2,'bed')}}
else if(t==='gym'){for(let u=iu0+1;u<iu1-1;u+=2.6){add(u,3.4,1,2,'tread');add(u,7,1.2,.8,'weights')}}
if(!['cine','comida','super','seg'].includes(t))add((S.u0+S.u1)/2+w*.25,8.2,2.6,.8,'counter');
if(t==='seg')add(mid-1,8.2,3,.8,'counter');
return P}
function s8bGrid(){s8bPlan();s8bWK=[];s8bVB=[];
for(let f=0;f<3;f++){const W=new Uint8Array(S8B_G*S8B_G);
S8B_P.forEach(p=>{s8bFill(W,p-S8B_CW,-407,p+S8B_CW,407,1);s8bFill(W,-407,p-S8B_CW,407,p+S8B_CW,1)});
if(f==0){s8bFill(W,-414,-403,-407,-397,1);s8bFill(W,407,397,414,403,1)}
s8bStores.filter(S=>S.f===f).forEach(S=>{s8bRectUV(W,S,S.u0+1,1,S.u1,9,1);const m=(S.u0+S.u1)/2,dw=S.u1-S.u0>=18?4:2;S.dw=dw;s8bRectUV(W,S,m-dw,0,m+dw,1,1);
S.props=s8bLayout(S);S.props.forEach(p=>{if(p.blk&&p.du>0)s8bRectUV(W,S,p.u-p.du/2,p.v-p.dv/2,p.u+p.du/2,p.v+p.dv/2,0)})});
S8B_P.forEach(ix=>S8B_P.forEach(iz=>{if(f>0)s8bFill(W,ix-5,iz-5,ix+5,iz+5,0);else for(let x=-4;x<4;x++)for(let z=-4;z<4;z++){if(Math.hypot(x+.5,z+.5)<3.6){const k=s8bI(ix+x+.5,iz+z+.5);if(k>=0)W[k]=0}}}));
const V=new Uint8Array(W.length);for(let k=0;k<W.length;k++)V[k]=W[k]?0:1;
s8bStores.filter(S=>S.f===f).forEach(S=>S.props.forEach(p=>{if(p.blk&&p.du>0&&['tablec','seats','counter','ticket','table','tread','weights','sofa','bed'].includes(p.kind))s8bRectUV(V,S,p.u-p.du/2,p.v-p.dv/2,p.u+p.du/2,p.v+p.dv/2,0)}));
S8B_P.forEach(ix=>S8B_P.forEach(iz=>{if(f>0)s8bFill(V,ix-5,iz-5,ix+5,iz+5,0);else s8bFill(V,ix-4,iz-4,ix+4,iz+4,0)}));
s8bWK.push(W);s8bVB.push(V)}}
function s8bCabin(E,x,z){const lx=x-TX11,d=(z-E.zd)*E.sz;return Math.abs(lx-E.cx)<1.5&&d>=0&&d<3}
function s8bOK(x,z){if(!s8bWK)return false;const lx=x-TX11;
if(s8bRide){const E=s8bRide,d=(z-E.zd)*E.sz;return Math.abs(lx-E.cx)<1.15&&d>.4&&d<2.6}
for(const E of s8bEl){const d=(z-E.zd)*E.sz;if(Math.abs(lx-E.cx)<1.5&&d>=0&&d<3)return E.f===s8bFl&&!E.mv&&Math.abs(lx-E.cx)<1.15&&d<2.6}
const k=s8bI(lx,z);if(k<0||!s8bWK[s8bFl][k])return false;
if(s8bFl==0&&lx<-407.4)return false;
if(s8bFl==0&&lx>407.4&&!s8bGate)return false;
if(s8bFl==2&&!s8bSecOpen&&s8bSeg&&s8bSeg.doorR){const r=s8bSeg.doorR;if(lx>r[0]&&lx<r[2]&&z>r[1]&&z<r[3])return false}
return true}
function s8bTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(!x||!x.fillRect)return null;draw(x,w,h);return new THREE.CanvasTexture(c)}
function s8bUV(geo,u,v){try{const a=geo.attributes.uv;for(let i=0;i<a.count;i++){a.setXY(i,a.getX(i)*u,a.getY(i)*v)}a.needsUpdate=true}catch(e){}return geo}
function s8bMerge(src){try{src.updateMatrixWorld(true);const B=new Map(),keep=[];src.traverse(m=>{if(!m.isMesh)return;if(m.userData.keep){keep.push(m);return}if(!B.has(m.material))B.set(m.material,[]);B.get(m.material).push(m)});
const out=new THREE.Group();B.forEach((list,mat)=>{let nv=0;const gs=list.map(m=>{let g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrixWorld);nv+=g.attributes.position.count;return g});
const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2);let o=0;gs.forEach(g=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,o*3);if(g.attributes.normal)N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);o+=c;g.dispose()});
const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.computeBoundingSphere();out.add(new THREE.Mesh(G,mat))});
keep.forEach(m=>{const w=m.matrixWorld.clone();out.add(m);w.decompose(m.position,m.quaternion,m.scale)});
src.traverse(m=>{if(m.isMesh&&!m.userData.keep&&m.geometry)m.geometry.dispose()});return out}catch(e){return src}}
function s8bDispose(g){if(!g)return;try{g.traverse(m=>{if(m.isMesh&&m.geometry)m.geometry.dispose()});if(g.parent)g.parent.remove(g)}catch(e){}}
/* ---------- materiales (una sola vez) ---------- */
function s8bMats(){if(s8bMat)return s8bMat;const tile=s8bTex(256,256,(x,w,h)=>{x.fillStyle='#d8d2c6';x.fillRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#cfc8ba':'#e2ddd2';x.fillRect(i*64+1,j*64+1,62,62)}x.fillStyle='rgba(60,40,30,.12)';for(let k=0;k<30;k++)x.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*10,1+Math.random()*3)});if(tile){tile.wrapS=tile.wrapT=THREE.RepeatWrapping}
const SM=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.7},o||{}));
const M={fl:SM('#ffffff',{map:tile,roughness:.35,side:THREE.DoubleSide}),wall:SM('#e8e2d8',{roughness:.85}),wall2:SM('#b8a890',{roughness:.8}),dark:SM('#2a2a30',{roughness:.6,metalness:.4}),met:SM('#9aa0a8',{metalness:.85,roughness:.25}),gls:SM('#a8d8e8',{transparent:true,opacity:.22,metalness:.9,roughness:.05,side:THREE.DoubleSide,depthWrite:false}),wood:SM('#8a5a34'),lit:new THREE.MeshBasicMaterial({color:'#fff6e0'}),plant:SM('#2e6a2a',{roughness:.8}),pot:SM('#c8663a',{roughness:.8}),grn:new THREE.MeshBasicMaterial({color:'#20e060'}),red:new THREE.MeshBasicMaterial({color:'#ff3020'}),ceil:SM('#f4efe6',{roughness:.9}),gold:SM('#d8b050',{metalness:.9,roughness:.25}),carp:SM('#7a0c18',{roughness:.95}),
blk:SM('#1a1410',{roughness:.4,metalness:.3}),vel:SM('#5a0a1a',{roughness:.95}),white:SM('#f0f0f0',{roughness:.5}),screen:new THREE.MeshBasicMaterial({color:'#4a8ad8'}),screen2:new THREE.MeshBasicMaterial({color:'#d84a8a'}),screen3:new THREE.MeshBasicMaterial({color:'#4ad88a'}),water:SM('#3a8ac8',{transparent:true,opacity:.55,roughness:.05}),fabric:SM('#3a5a8a',{roughness:.95}),fabric2:SM('#8a3a3a',{roughness:.95}),rubber:SM('#1a1a1a',{roughness:.9}),seat:SM('#8a1a2a',{roughness:.8}),stair:SM('#5a6a5a',{metalness:.5,roughness:.5}),door:SM('#b8bcc4',{metalness:.9,roughness:.2}),steel:SM('#8a8a90',{metalness:.9,roughness:.15}),sec:SM('#4a5058',{metalness:.7,roughness:.35})};
M.PAL=['#c83a3a','#3a6ac8','#e8c83a','#3aa860','#8a3ab4','#e88a3a','#2a2a2a','#e8e8e8','#d85a9a'].map(c=>SM(c,{roughness:.85}));
const signC=['#1a3a6a','#6a1a3a','#1a5a3a','#5a3a1a','#3a1a6a','#6a4a1a'],signs={};
M.sign=(nm,lux)=>{const key=nm+(lux?'L':'');if(signs[key]!==undefined)return signs[key];const t=s8bTex(512,96,(x,W,H)=>{let h=0;for(const ch of nm)h=(h*31+ch.charCodeAt(0))>>>0;x.fillStyle=lux?'#0c0a08':signC[h%signC.length];x.fillRect(0,0,W,H);x.strokeStyle=lux?'#d8b050':'#ffd890';x.lineWidth=4;x.strokeRect(6,6,W-12,H-12);x.fillStyle=nm==='SEGURIDAD'?'#ff5040':lux?'#e8c870':'#fff';x.font='bold '+(nm.length>14?32:nm.length>10?40:50)+'px '+(lux?'serif':'sans-serif');x.textAlign='center';x.textBaseline='middle';x.fillText(nm,W/2,H/2+3)});const m=t?new THREE.MeshBasicMaterial({map:t}):M.lit;signs[key]=m;return m};
s8bMat=M;return M}
/* ---------- muebles (en coordenadas de la tienda: u = a lo largo del frente, v = hacia adentro) ---------- */
function s8bProp(G,p,M,R,y){const x=p.u,z=p.v;
const box=(w,h,d,m,bx,by,bz)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(bx,by,bz);G.add(b);return b};
const cyl=(r1,r2,h,m,bx,by,bz,seg)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||10),m);c.position.set(bx,by,bz);G.add(c);return c};
const pc=()=>M.PAL[(R()*M.PAL.length)|0];
switch(p.kind){
case'rack':{box(.06,.06,2.8,M.met,x,y+1.6,z);box(.06,1.6,.06,M.met,x,y+.8,z-1.35);box(.06,1.6,.06,M.met,x,y+.8,z+1.35);for(let q=0;q<7;q++){const sh=box(.5,.75,.06,pc(),x,y+1.18,z-1.05+q*.35);sh.rotation.y=(R()-.5)*.3}break}
case'vitrina':{box(.95,.9,2.8,M.blk,x,y+.45,z);box(.9,.04,2.7,M.vel,x,y+.92,z);box(.95,.5,2.8,M.gls,x,y+1.17,z);box(.98,.04,2.84,M.gold,x,y+1.43,z);for(let i=0;i<4;i++){const iz=z-1+i*.66;if(i%2){const t=new THREE.Mesh(new THREE.TorusGeometry(.1,.025,6,12),M.gold);t.rotation.x=Math.PI/2;t.position.set(x,y+.99,iz);G.add(t)}else box(.3,.22,.13,pc(),x,y+1.05,iz)}break}
case'shelf':{const L=p.du,c=p.c,wm=c==='farmacia'?M.white:M.wood;box(L,2.1,.08,wm,x,y+1.05,z);for(const lv of[.35,.95,1.55]){box(L,.05,.85,wm,x,y+lv,z);const nI=Math.floor(L/.6);for(let i=0;i<nI;i++){if(R()<.15)continue;const ix=x-L/2+.3+i*.6;if(c==='zapatos')box(.38,.16,.28,pc(),ix,y+lv+.1,z);else if(c==='libreria')box(.4,.3,.2,pc(),ix,y+lv+.17,z);else if(c==='juguetes')box(.34,.32+R()*.12,.3,pc(),ix,y+lv+.18,z);else if(c==='farmacia')box(.14,.2,.12,R()<.5?M.white:pc(),ix,y+lv+.12,z);else box(.45,.25,.4,pc(),ix,y+lv+.14,z)}}break}
case'cart':{box(.6,.4,.9,M.met,x,y+.6,z);box(.6,.04,.04,M.dark,x,y+1,z+.5);break}
case'table':{box(p.du,.8,p.dv,M.white,x,y+.4,z);for(let i=0;i<Math.floor(p.du/1.1);i++){const tx=x-p.du/2+.5+i*1.1;box(.6,.4,.03,M.dark,tx,y+1.05,z);box(.55,.35,.01,[M.screen,M.screen2,M.screen3][i%3],tx,y+1.05,z-.02)}break}
case'tvwall':{for(let i=0;i<5;i++){const tx=x-3.2+i*1.6;box(1.4,.85,.06,M.dark,tx,y+2.2,z-.1);box(1.3,.75,.01,[M.screen,M.screen2,M.screen3][i%3],tx,y+2.2,z-.14)}break}
case'tanks':{box(p.du,.8,p.dv,M.dark,x,y+.4,z);box(p.du-.1,.9,p.dv-.1,M.water,x,y+1.25,z);for(let i=0;i<8;i++)box(.12,.06,.04,M.PAL[[0,2,5][i%3]],x-p.du/2+.4+R()*(p.du-.8),y+1+R()*.6,z+(R()-.5)*.6);break}
case'cabinet':{box(.8,1.8,.7,[M.fabric,M.fabric2,M.dark][(R()*3)|0],x,y+.9,z);box(.6,.45,.02,[M.screen,M.screen2,M.screen3][(R()*3)|0],x,y+1.35,z-.36);break}
case'tablec':{cyl(.5,.5,.05,M.white,x,y+.75,z,14);cyl(.05,.05,.75,M.met,x,y+.37,z,6);for(let k=0;k<4;k++){const a=k/4*6.283+.4;box(.4,.05,.4,M.met,x+Math.cos(a)*.75,y+.45,z+Math.sin(a)*.75)}break}
case'stall':{box(p.du,1.1,p.dv,M.wood,x,y+.55,z);box(p.du,.1,p.dv+.3,M.met,x,y+1.15,z);box(p.du,2.4,.1,M.wall,x,y+1.2,z+.5);const sg=new THREE.Mesh(new THREE.PlaneGeometry(p.du-.4,.8),M.sign(p.nm,false));sg.position.set(x,y+2.8,z+.4);sg.rotation.y=Math.PI;sg.userData.keep=true;G.add(sg);break}
case'ticket':{box(p.du,1.1,p.dv,M.seat,x,y+.55,z);box(p.du,.08,p.dv+.2,M.gold,x,y+1.12,z);box(.9,1,.7,M.gls,x+1.6,y+1.6,z);break}
case'screen':{box(8,3.2,.1,M.dark,x,y+3,z);box(7.6,2.8,.02,M.screen,x,y+3,z-.06);break}
case'seats':{for(let i=0;i<4;i++){box(.5,.45,.5,M.seat,x-.75+i*.5,y+.23,z);box(.5,.55,.12,M.seat,x-.75+i*.5,y+.6,z+.25)}break}
case'sofa':{box(p.du,.45,p.dv,R()<.5?M.fabric:M.fabric2,x,y+.23,z);box(p.du,.5,.25,M.fabric,x,y+.65,z+.4);break}
case'bed':{box(p.du,.45,p.dv,M.wood,x,y+.22,z);box(p.du-.1,.2,p.dv-.1,M.white,x,y+.55,z);box(p.du-.2,.15,.5,M.fabric2,x,y+.72,z+p.dv/2-.4);break}
case'tread':{box(.8,.15,1.8,M.rubber,x,y+.1,z);box(.08,1.2,.08,M.met,x-.35,y+.7,z-.8);box(.08,1.2,.08,M.met,x+.35,y+.7,z-.8);box(.8,.25,.15,M.dark,x,y+1.35,z-.8);break}
case'weights':{box(1.2,.05,.4,M.met,x,y+.5,z);for(const a of[-.5,.5])cyl(.22,.22,.08,M.rubber,x+a,y+.5,z).rotation.z=Math.PI/2;break}
case'counter':{box(p.du,1.05,p.dv,M.wood,x,y+.52,z);box(.5,.3,.4,M.dark,x+.6,y+1.2,z);break}}}
/* ---------- trozos (una cuadra de 100 m) que se construyen cerca de ti ---------- */
function s8bShell(i,j){const M=s8bMats(),X=TX11,G=new THREE.Group(),R=s8bRnd(i*977+j*131+5);const P=S8B_P,CW=S8B_CW;
const box=(w,h,d,m,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(X+x,y,z);G.add(b);return b};
const plane=(w,d,m,x,y,z)=>{const g=s8bUV(new THREE.PlaneGeometry(w,d),w/4,d/4);const p=new THREE.Mesh(g,m);p.rotation.x=-Math.PI/2;p.position.set(X+x,y,z);G.add(p);return p};
const cyl=(r1,r2,h,m,x,y,z,seg)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||12),m);c.position.set(X+x,y,z);G.add(c);return c};
const sph=(r,m,x,y,z)=>{const c=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),m);c.position.set(X+x,y,z);G.add(c);return c};
const bx0=P[i]+CW,bx1=P[i+1]-CW,bz0=P[j]+CW,bz1=P[j+1]-CW,bw=bx1-bx0;
// pisos de la cuadra (tiendas)
for(let f=0;f<4;f++)plane(bw,bw,f==3?M.ceil:M.fl,(bx0+bx1)/2,f*S8B_FH+(f==3?-.02:.01),(bz0+bz1)/2);
// pasillos: sur y oeste de la cuadra (y este/norte si es la última)
const arms=[[bx0,P[j]-CW,bx1,P[j]+CW],[P[i]-CW,bz0,P[i]+CW,bz1]];if(i==7)arms.push([P[8]-CW,bz0,P[8]+CW,bz1]);if(j==7)arms.push([bx0,P[8]-CW,bx1,P[8]+CW]);
const nodes=[[P[i],P[j]]];if(i==7)nodes.push([P[8],P[j]]);if(j==7)nodes.push([P[i],P[8]]);if(i==7&&j==7)nodes.push([P[8],P[8]]);
for(let f=0;f<4;f++){const y=f*S8B_FH;arms.forEach(r=>{const w=r[2]-r[0],d=r[3]-r[1];plane(w,d,f==3?M.ceil:M.fl,(r[0]+r[2])/2,y+(f==3?-.02:.01),(r[1]+r[3])/2)});
nodes.forEach(([ix,iz])=>{if(f==0||f==3)plane(14,14,f==3?M.ceil:M.fl,ix,y+(f==3?-.02:.01),iz);else{plane(14,2,M.fl,ix,y+.01,iz+6);plane(14,2,M.fl,ix,y+.01,iz-6);plane(2,10,M.fl,ix+6,y+.01,iz);plane(2,10,M.fl,ix-6,y+.01,iz);
box(10,1.1,.05,M.gls,ix,y+.55,iz+5);box(10,1.1,.05,M.gls,ix,y+.55,iz-5);box(.05,1.1,10,M.gls,ix+5,y+.55,iz);box(.05,1.1,10,M.gls,ix-5,y+.55,iz);box(10.2,.08,.12,M.met,ix,y+1.12,iz+5);box(10.2,.08,.12,M.met,ix,y+1.12,iz-5);box(.12,.08,10.2,M.met,ix+5,y+1.12,iz);box(.12,.08,10.2,M.met,ix-5,y+1.12,iz);box(10.4,.35,.4,M.wall2,ix,y-.15,iz+5.2);box(10.4,.35,.4,M.wall2,ix,y-.15,iz-5.2)}})}
// fuente o jardinera en los cruces
nodes.forEach(([ix,iz],q)=>{if(((ix+iz)/100)%2==0){cyl(3.4,3.6,.7,M.wall,ix,.35,iz,20);const w=new THREE.Mesh(new THREE.CircleGeometry(3.1,20),M.water);w.rotation.x=-Math.PI/2;w.position.set(X+ix,.62,iz);G.add(w);cyl(.35,.5,2.2,M.white,ix,1.4,iz);cyl(1.2,.5,.3,M.white,ix,2.5,iz,14)}else{cyl(3.4,3.4,.5,M.wood,ix,.25,iz,18);for(let k=0;k<6;k++){const a=k/6*6.283;sph(.55,M.plant,ix+Math.cos(a)*2.6,1,iz+Math.sin(a)*2.6)}cyl(.25,.35,4,M.wood,ix,2.5,iz);sph(1.8,M.plant,ix,4.8,iz)}});
// luces del techo y bancas en los pasillos
for(let f=0;f<3;f++){const y=f*S8B_FH;arms.forEach(r=>{const horiz=r[2]-r[0]>r[3]-r[1];const L=horiz?r[2]-r[0]:r[3]-r[1];for(let k=0;k<Math.floor(L/9);k++){const t=(horiz?r[0]:r[1])+4.5+k*9;for(const o of[-3.5,3.5]){if(horiz)box(2.2,.06,.6,M.lit,t,y+5.9,(r[1]+r[3])/2+o);else box(.6,.06,2.2,M.lit,(r[0]+r[2])/2+o,y+5.9,t)}}
for(let k=1;k<4;k++){const t=(horiz?r[0]:r[1])+k*L/4,c=horiz?(r[1]+r[3])/2:(r[0]+r[2])/2;if(k==2){if(horiz){cyl(.5,.38,.8,M.pot,t,y+.4,c);sph(.6,M.plant,t,y+1.3,c)}else{cyl(.5,.38,.8,M.pot,c,y+.4,t);sph(.6,M.plant,c,y+1.3,t)}}else{if(horiz)box(2.4,.45,.7,M.wood,t,y+.25,c);else box(.7,.45,2.4,M.wood,c,y+.25,t)}}
if(f==2&&!(i==7&&j==7)){if(horiz)box(L,.02,1.8,M.carp,(r[0]+r[2])/2,y+.02,(r[1]+r[3])/2);else box(1.8,.02,L,M.carp,(r[0]+r[2])/2,y+.02,(r[1]+r[3])/2)}})}
// esquinas de la cuadra (macizas) y muro de afuera
for(const[cx,cz]of[[bx0,bz0],[bx1,bz0],[bx0,bz1],[bx1,bz1]]){const ex=s8bEl.find(E=>Math.abs((P[E.a]+E.sx*CW)-cx)<.1&&Math.abs((P[E.b]+E.sz*CW)-cz)<.1);const sx=cx===bx0?1:-1,sz=cz===bz0?1:-1;
for(let f=0;f<3;f++){const y=f*S8B_FH;const a1=Math.min(cx,cx+sx*S8B_SD),a2=Math.max(cx,cx+sx*S8B_SD);const segs=ex?[[a1,ex.cx-1.75],[ex.cx+1.75,a2]]:[[a1,a2]];segs.forEach(([q1,q2])=>{if(q2-q1>.05)box(q2-q1,S8B_FH,.3,M.wall2,(q1+q2)/2,y+3,cz+sz*.15)});if(ex)box(3.5,S8B_FH-3.3,.3,M.wall2,ex.cx,y+4.65,cz+sz*.15);box(.3,S8B_FH,S8B_SD,M.wall2,cx+sx*.15,y+3,cz+sz*S8B_SD/2);
if(ex){const zd=ex.zd;box(3.4,.4,.2,M.met,ex.cx,y+3.1,zd);box(.3,3,.3,M.met,ex.cx-1.75,y+1.5,zd);box(.3,3,.3,M.met,ex.cx+1.75,y+1.5,zd);box(.25,.5,.08,M.dark,ex.cx+2.3,y+1.3,zd-ex.sz*.05);box(2,2.4,.15,M.stair,ex.stx,y+1.2,cz+sz*.25);box(1.2,.3,.05,M.grn,ex.stx,y+2.7,cz+sz*.1)}}
if(ex){const sh=new THREE.Mesh(new THREE.BoxGeometry(3.2,18,3.2),M.gls);sh.position.set(X+ex.cx,9,ex.zd+ex.sz*1.6);G.add(sh)}}
const wz0=P[j]-CW,wz1=P[j+1]+CW,wx0=P[i]-CW,wx1=P[i+1]+CW;const wallZ=(x,gap)=>{const pcs=gap?[[wz0,gap-3],[gap+3,wz1]]:[[wz0,wz1]];pcs.forEach(([q1,q2])=>box(.6,18,q2-q1,M.wall2,x,9,(q1+q2)/2))};if(i==0)wallZ(P[0]-CW-.3,j==0?-400:0);if(i==7)wallZ(P[8]+CW+.3,j==7?400:0);if(j==0)box(wx1-wx0,18,.6,M.wall2,(wx0+wx1)/2,9,P[0]-CW-.3);if(j==7)box(wx1-wx0,18,.6,M.wall2,(wx0+wx1)/2,9,P[8]+CW+.3);
// frentes de tienda (todos los pisos)
s8bStores.filter(S=>S.i===i&&S.j===j).forEach(S=>{const L=new THREE.Group();L.position.set(X+S.ox,0,S.oz);L.rotation.y=S.ry;G.add(L);const y=S.f*S8B_FH,u0=S.u0,u1=S.u1,w=u1-u0,m=(u0+u1)/2,dw=S.dw,lux=S.type==='lujo'||S.type==='seg';
const lb=(ww,hh,dd,mm,x,yy,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(ww,hh,dd),mm);b.position.set(x,yy,z);L.add(b);return b};
const lw=(m-dw)-u0,rw=u1-(m+dw);lb(lw,.8,.3,M.dark,u0+lw/2,y+.4,.5);lb(rw,.8,.3,M.dark,m+dw+rw/2,y+.4,.5);lb(lw,3.2,.06,M.gls,u0+lw/2,y+2.4,.5);lb(rw,3.2,.06,M.gls,m+dw+rw/2,y+2.4,.5);
lb(w,1.8,.35,M.wall,m,y+4.9,.5);lb(.35,S8B_FH,S8B_SD,M.wall,u0+.18,y+3,S8B_SD/2);lb(.35,S8B_FH,S8B_SD,M.wall,u1-.18,y+3,S8B_SD/2);lb(w,S8B_FH,.3,M.wall2,m,y+3,S8B_SD-.3);lb(w,.08,S8B_SD,M.ceil,m,y+5.96,S8B_SD/2);
const sm=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(w-1,w>=18?9:6),1.1),M.sign(S.nm,lux));sm.position.set(m,y+4.9,.31);sm.rotation.y=Math.PI;sm.userData.keep=true;L.add(sm);
if(S.type==='seg'){const a=s8bUV2(S,m-dw,0),b=s8bUV2(S,m+dw,1);S.doorR=[Math.min(a[0],b[0])-.3,Math.min(a[1],b[1])-.4,Math.max(a[0],b[0])+.3,Math.max(a[1],b[1])+.4]}});
return s8bMerge(G)}
function s8bInterior(i,j,f){const M=s8bMats(),G=new THREE.Group();s8bStores.filter(S=>S.i===i&&S.j===j&&S.f===f).forEach(S=>{const L=new THREE.Group();L.position.set(TX11+S.ox,0,S.oz);L.rotation.y=S.ry;G.add(L);const R=s8bRnd(S.k*53+11),y=f*S8B_FH;
const w=S.u1-S.u0,m=(S.u0+S.u1)/2;const sh1=new THREE.Mesh(new THREE.BoxGeometry(w-1.4,.08,.6),M.wood);sh1.position.set(m,y+1.2,S8B_SD-.8);L.add(sh1);
S.props.forEach(p=>s8bProp(L,p,M,R,y))});return s8bMerge(G)}
function s8bChunkUpd(force){if(!mall11)return;const lx=me.x-TX11,lz=me.z;let built=0;
for(let i=0;i<8;i++)for(let j=0;j<8;j++){const cx=(S8B_P[i]+S8B_P[i+1])/2,cz=(S8B_P[j]+S8B_P[j+1])/2,d=Math.max(Math.abs(lx-cx),Math.abs(lz-cz)),key=i+'_'+j;let C=s8bCh[key];
if(d<125){if(!C){if(!force&&built>=1)continue;C=s8bCh[key]={sh:s8bShell(i,j),inn:null,fi:-1,el:[]};mall11.add(C.sh);s8bElBuild(C,i,j);built++}
const wantF=s8bRide?s8bRide.tf:s8bFl;if(C.fi!==wantF&&d<110){if(!force&&built>=2)continue;s8bDispose(C.inn);C.inn=s8bInterior(i,j,wantF);C.fi=wantF;mall11.add(C.inn);built++}
C.sh.visible=d<100;if(C.inn)C.inn.visible=d<90}
else if(C&&d>165){s8bDispose(C.sh);s8bDispose(C.inn);C.el.forEach(E=>{E.doors&&E.doors.forEach(D=>{D.d.forEach(p=>s8bDispose(p));s8bDispose(D.ar)});s8bDispose(E.cab);E.cab=null;E.doors=null});delete s8bCh[key]}}}
/* ---------- elevadores ---------- */
function s8bElBuild(C,i,j){const M=s8bMats(),X=TX11;s8bEl.filter(E=>E.i===i&&E.j===j&&!E.cab).forEach(E=>{const cab=new THREE.Group();cab.position.set(X+E.cx,E.y,E.zd+E.sz*1.5);if(E.sz<0)cab.rotation.y=Math.PI;mall11.add(cab);
const add=(g,m,x,y,z)=>{const q=new THREE.Mesh(g,m);q.position.set(x,y,z);cab.add(q);return q};add(new THREE.BoxGeometry(3,.15,3),M.dark,0,.07,0);add(new THREE.BoxGeometry(3,.15,3),M.met,0,3,0);add(new THREE.BoxGeometry(1.2,.04,.6),M.lit,0,2.92,0);
for(const xx of[-1.47,1.47])add(new THREE.BoxGeometry(.05,2.9,3),M.gls,xx,1.5,0);add(new THREE.BoxGeometry(3,2.9,.06),M.steel,0,1.5,1.45);add(new THREE.BoxGeometry(2.6,.06,.06),M.met,0,1,1.35);
E.cab=cab;E.doors=[];for(let f=0;f<3;f++){const d=[-1,1].map(k=>{const p=new THREE.Mesh(new THREE.BoxGeometry(1.5,2.9,.08),M.door);p.position.set(X+E.cx+k*.75,f*S8B_FH+1.45,E.zd);mall11.add(p);return p});const ar=new THREE.Mesh(new THREE.PlaneGeometry(.5,.25),new THREE.MeshBasicMaterial({color:'#ff9020'}));ar.position.set(X+E.cx,f*S8B_FH+3.1,E.zd-E.sz*.12);if(E.sz>0)ar.rotation.y=Math.PI;mall11.add(ar);d.push(ar);E.doors.push({d:d.slice(0,2),ar,o:E.f===f?1:0})}C.el.push(E)})}
function s8bElUpd(dt){s8bEl.forEach(E=>{const near=Math.abs(TX11+E.cx-me.x)<130&&Math.abs(E.zd-me.z)<130;if(E.mv){const ty=E.tf*S8B_FH,dy=ty-E.y,st=Math.min(Math.abs(dy),1.15*dt)*Math.sign(dy);E.y+=st;if(Math.abs(ty-E.y)<.01){E.y=ty;E.mv=false;E.f=E.tf;if(near){tone(1320,1320,.25,'sine',.06);setTimeout(()=>tone(1050,1050,.3,'sine',.06),180)}
if(s8bRide===E){s8bRide=null;s8bFl=E.f;me.fy=E.y;if(s8bFr&&s8bFr.ride){s8bFr.ride=false;s8bFr.fl=E.f}toast('🛗 Piso '+(E.f+1),1)}
s8bMks.forEach(K=>{if(K.f===E.f&&!K.hide&&K.st!=='chase'&&Math.hypot(K.o.x-(TX11+E.cx),K.o.z-E.zd)<24){K.st='heard';K.tg=[TX11+E.cx,E.zd-E.sz*2];K.path=[]}})}}
if(!E.cab)return;E.cab.position.y=E.y;if(s8bRide===E){me.fy=E.y;if(s8bFr&&s8bFr.ride)s8bFr.fy=E.y}
E.doors.forEach((D,f)=>{const want=!E.mv&&E.f===f?1:0;D.o+=(want-D.o)*Math.min(1,dt*2.2);D.d.forEach((p,k)=>{p.position.x=TX11+E.cx+(k?1:-1)*(.75+D.o*1.45)});D.ar.material.color.set(E.mv?(E.tf>E.f?'#30ff60':'#ff9020'):E.f===f?'#30ff60':'#664020')})})}
function s8bInCab(){for(const E of s8bEl)if(!E.mv&&E.f===s8bFl&&s8bCabin(E,me.x,me.z))return E;return null}
function s8bNearCall(){const lx=me.x-TX11;for(const E of s8bEl){const d=(me.z-E.zd)*E.sz;if(Math.abs(lx-E.cx)<3.6&&d>-3.6&&d<0)return E}return null}
/* ---------- BFS y vista ---------- */
function s8bBFS(f,sx,sz,tx,tz,lim){const W=s8bWK[f];const s=s8bI(sx-TX11,sz),t=s8bI(tx-TX11,tz);if(s<0||t<0||!W[t])return null;const L=lim||60;const si=s%S8B_G,sj=(s/S8B_G)|0,ti=t%S8B_G,tj=(t/S8B_G)|0;const i0=Math.max(0,Math.min(si,ti)-L),i1=Math.min(S8B_G-1,Math.max(si,ti)+L),j0=Math.max(0,Math.min(sj,tj)-L),j1=Math.min(S8B_G-1,Math.max(sj,tj)+L);
const P=new Map();P.set(s,s);const q=[s];let h=0;
while(h<q.length){const c=q[h++];if(c===t)break;const ci=c%S8B_G,cj=(c/S8B_G)|0;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const ni=ci+di,nj=cj+dj;if(ni<i0||nj<j0||ni>i1||nj>j1)continue;const nn=nj*S8B_G+ni;if(P.has(nn)||!W[nn])continue;if(di&&dj&&(!W[cj*S8B_G+ni]||!W[nj*S8B_G+ci]))continue;P.set(nn,c);q.push(nn)}}
if(!P.has(t))return null;const path=[];let c=t;while(c!==s){path.push([TX11+c%S8B_G-S8B_O+.5,((c/S8B_G)|0)-S8B_O+.5]);c=P.get(c)}return path.reverse()}
function s8bLOS(f,ax,az,bx,bz){const V=s8bVB[f];const d=Math.hypot(bx-ax,bz-az),n=Math.ceil(d*2);for(let i=1;i<n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;const k=s8bI(x-TX11,z);if(k<0||V[k])return false}return true}
function s8bStair(x,z){let b=s8bEl[0],bd=1e9;s8bEl.forEach(E=>{const d=Math.abs(TX11+E.stx-x)+Math.abs(E.stz-z);if(d<bd){bd=d;b=E}});return[TX11+b.stx,b.stz]}
function s8bWalkPt(f,cx,cz,rad,minD){for(let k=0;k<120;k++){const a=Math.random()*6.283,r=(minD||0)+Math.random()*(rad-(minD||0));const x=cx-TX11+Math.cos(a)*r,z=cz+Math.sin(a)*r;const i=s8bI(x,z);if(i>=0&&s8bWK[f][i])return[TX11+Math.floor(x)+.5,Math.floor(z)+.5]}return null}
/* ---------- Manikis (muchísimos: siempre hay varios cerca de ti) ---------- */
function s8bMkNew(f,x,z){let o=null;try{o=wvReg(cvReg(mkMon2(),mkManiki),'mq')}catch(e){try{o=mkMon2()}catch(e2){}}o.active=true;o.g.visible=false;const M={o,f,st:'patrol',path:[],pT:0,tg:null,seenT:-9,lx:0,lz:0,stairT:0,hide:false,stun:0,wait:0,huntF:-1,yaw:0};s8bMkPut(M,x,z,f);return M}
function s8bMkPut(M,x,z,f){M.o.x=M.o.lx=x;M.o.z=M.o.lz=z;M.f=f;M.path=[];M.pT=0;M.tg=null}
function s8bLocalP(){return{x:me.x,z:me.z,walking:me.walking,fl:s8bFl,ride:!!s8bRide,crouch:crouch,inCab:!!s8bInCab(),remote:false,run:s8bRunOn}}
function s8bTargetOf(o){const L=s8bLocalP();let best=L,bd=Math.hypot(o.x-L.x,o.z-L.z)+(L.fl!==undefined&&o.__f!==undefined&&L.fl!==o.__f?50:0);try{if(typeof mpRemotes==='function')mpRemotes().forEach(R=>{const d=Math.hypot(o.x-R.x,o.z-R.z)+(R.fl!==o.__f?50:0);if(d<bd){bd=d;best=R}})}catch(e){}return best}
function s8bMkUpd(M,dt){const o=M.o;o.__f=M.f;const pl=s8bTargetOf(o);const dFar=Math.max(Math.abs(o.x-pl.x),Math.abs(o.z-pl.z));
if(dFar>115&&M.st!=='chase'){o.g.visible=false;if(T>s8bRelocT){s8bRelocT=T+.7;const f=Math.random()<.5?pl.fl:(Math.random()*3)|0;const p=s8bWalkPt(f,pl.x,pl.z,100,55);if(p){s8bMkPut(M,p[0],p[1],f);M.st='patrol';M.hide=false}}return}
const sameF=M.f===pl.fl&&!pl.ride;const dx=pl.x-o.x,dz=pl.z-o.z,d=Math.hypot(dx,dz);
if(M.hide){M.stairT-=dt;o.g.visible=false;if(M.stairT<=0){M.hide=false;const[sx,sz]=s8bStair(o.x,o.z);s8bMkPut(M,sx,sz,M.tf);M.st=M.huntF>=0?'search':'patrol';M.tg=M.huntF>=0?s8bWalkPt(M.f,pl.x,pl.z,25,0):null;M.huntF=-1;tone(90,60,.5,'square',.04)}return}
o.g.visible=true;if(T<M.stun){o.walking=false;return}
const fx=Math.cos(M.yaw),fz=-Math.sin(M.yaw);let sees=false;if(sameF&&d<(pl.crouch?9:17)){const dot=(dx*fx+dz*fz)/(d||1);if((dot>.57||d<1.8)&&s8bLOS(M.f,o.x,o.z,pl.x,pl.z))sees=true}
if(sees){if(M.st!=='chase'&&!pl.remote){toast('👁 ¡UN MANIKI TE VIO!',1.2);tone(120,60,.6,'sawtooth',.08);shake=.4}M.st='chase';M.seenT=T;M.lx=pl.x;M.lz=pl.z}
else if(sameF&&M.st!=='chase'&&pl.walking&&!pl.crouch&&d<(pl.run?17:9)&&T>s8bNoiseT){s8bNoiseT=T+1.2;M.st='heard';M.tg=[pl.x,pl.z];M.path=[];if(!pl.remote&&(!M.hT||T-M.hT>4)){M.hT=T;toast('👂 Un Maniki te escuchó… ¡agáchate!',1.3)}}
if(M.st==='chase'&&T-M.seenT>4){M.st='search';M.tg=[M.lx,M.lz];M.path=[];M.wait=0}
if(M.st==='chase'&&!sameF&&T-M.seenT>1.2){M.st='search';M.tg=[M.lx,M.lz];M.path=[];if(pl.ride||M.f!==pl.fl)M.huntF=(!pl.remote&&s8bRide)?s8bRide.tf:pl.fl}
let tx,tz,sp=2.7;if(M.st==='chase'){tx=sameF?pl.x:M.lx;tz=sameF?pl.z:M.lz;sp=5.05}else if(M.st==='heard'||M.st==='search'){if(!M.tg)M.tg=s8bWalkPt(M.f,o.x,o.z,20,3)||[o.x,o.z];[tx,tz]=M.tg;sp=3.6}else{if(!M.tg){if(Math.random()<.25){M.tg=s8bStair(o.x,o.z);M.goStair=true}else{M.tg=s8bWalkPt(M.f,o.x,o.z,30,6)||[o.x,o.z];M.goStair=false}}[tx,tz]=M.tg}
if(M.huntF>=0&&M.st==='search'&&!M.goStair&&M.tg&&Math.hypot(o.x-M.tg[0],o.z-M.tg[1])<1.5){M.tg=s8bStair(o.x,o.z);M.goStair=true;M.path=[]}
if(T>M.pT){M.pT=T+(M.st==='chase'?.3:.9);M.path=s8bBFS(M.f,o.x,o.z,tx,tz,30)||[];if(!M.path.length&&M.st!=='chase'){M.tg=null}}
const nx=M.path[0];let moved=false;if(nx){const ex=nx[0]-o.x,ez=nx[1]-o.z,ed=Math.hypot(ex,ez);if(ed<.35)M.path.shift();else{const st=Math.min(ed,sp*dt);o.x+=ex/ed*st;o.z+=ez/ed*st;M.yaw=Math.atan2(-ez,ex);moved=true}}
else if(M.st==='chase'&&sameF&&d>.8){const st=sp*dt;const nx2=o.x+dx/d*st,nz2=o.z+dz/d*st;const ii=s8bI(nx2-TX11,nz2);if(ii>=0&&s8bWK[M.f][ii]){o.x=nx2;o.z=nz2}M.yaw=Math.atan2(-dz,dx);moved=true}
o.walking=moved;o.yaw=o.tyaw=M.yaw;
if(!moved&&M.tg&&Math.hypot(o.x-M.tg[0],o.z-M.tg[1])<1.6){if(M.goStair){M.goStair=false;M.hide=true;M.stairT=3;M.tf=M.huntF>=0?M.huntF:(M.f+1+((Math.random()*2)|0))%3;M.tg=null;return}M.wait+=dt;if(M.wait>1.5){M.wait=0;M.tg=null;if(M.st!=='chase')M.st='patrol'}}
if(sameF&&d<1.15&&!over&&!pl.inCab){M.stun=T+2.2;blood(pl.x,1.3+pl.fl*S8B_FH,pl.z,14);if(pl.remote){try{mpHit(pl.uid)}catch(e){}M.st='patrol';M.tg=null;M.goStair=false;M.hide=true;M.stairT=4;M.tf=(pl.fl+1)%3;return}shake=1.2;crash();ch5Hurt('¡UN MANIKI TE ATRAPÓ!');if(!over){M.st='patrol';M.tg=null;M.goStair=false;M.hide=true;M.stairT=4;M.tf=(s8bFl+1)%3;toast('🧍 Ese Maniki se fue por las escaleras… ¡escóndete!',2)}}}
/* ---------- acciones ---------- */
function s8bAct(){if(s8bRide)return;const E=s8bInCab();
if(E){let t=E.f+E.dir;if(t>2||t<0){E.dir=-E.dir;t=E.f+E.dir}E.tf=t;E.mv=true;s8bRide=E;tone(600,900,.2,'sine',.05);
if(s8bFr&&s8bFr.follow&&s8bFr.fl===s8bFl&&Math.hypot(s8bFr.x-me.x,s8bFr.z-me.z)<7){s8bFr.ride=true;s8bFr.x=TX11+E.cx+(me.x>TX11+E.cx?-.6:.6);s8bFr.z=E.zd+E.sz*1.8}
s8bMks.forEach(K=>{if(K.st==='chase'){toast('🛗 ¡Te salvaste! Los Manikis no pueden entrar al elevador',1.8);K.st='search';K.tg=[TX11+E.cx,E.zd-E.sz*2];K.path=[];K.huntF=t}});return}
const C=s8bNearCall();if(C&&(C.f!==s8bFl||C.mv)){if(!C.mv){C.tf=s8bFl;C.mv=true;C.dir=s8bFl===2?-1:s8bFl===0?1:C.dir;toast('🛗 Llamaste al elevador…',1.2);tone(800,800,.15,'sine',.05)}return}
if(s8bSt>=1&&s8bFl==2&&!s8bSecOpen&&s8bNearSeg()){s8bSecOpen=true;tone(400,900,.4,'square',.05);toast('🔌 ¡Pusiste los fusibles! La puerta se abrió',1.6);s8bSt=2;return}
if(s8bSt>=2&&s8bFl==2&&s8bNearSw()&&!s8bGate){s8bGate=true;s8bSt=3;tone(200,90,1.4,'sawtooth',.06);shake=.6;toast('⚡ ¡La SALIDA (esquina noreste, piso 1) se está abriendo!',2.4);if(s8bSwM)s8bSwM.userData.lv.material.color.set('#30ff60');obj('🚪 Baja al PISO 1 y escapa por la SALIDA de la esquina noreste con Coco');return}}
function s8bSegFront(){const S=s8bSeg,m=(S.u0+S.u1)/2;return s8bUV2(S,m,-2)}
function s8bSwPos(){const S=s8bSeg;return s8bUV2(S,S.u1-1.6,8.4)}
function s8bNearSeg(){if(!s8bSeg)return false;const p=s8bSegFront();return Math.hypot(me.x-TX11-p[0],me.z-p[1])<3.2}
function s8bNearSw(){if(!s8bSeg)return false;const p=s8bSwPos();return Math.hypot(me.x-TX11-p[0],me.z-p[1])<2}
function s8bActLabel(){if(s8bRide)return'';const E=s8bInCab();if(E){let t=E.f+E.dir;if(t>2||t<0)t=E.f-E.dir;return'🛗 Ir al piso '+(t+1)}const C=s8bNearCall();if(C&&(C.f!==s8bFl||C.mv))return C.mv?'🛗 Ya viene…':'🛗 Llamar elevador';
if(s8bSt>=1&&s8bFl==2&&!s8bSecOpen&&s8bNearSeg())return'🔌 Poner fusibles';if(s8bSt>=2&&s8bFl==2&&s8bNearSw()&&!s8bGate)return'⚡ Activar';return''}
/* ---------- bucle ---------- */
function s8bUpd(dt){if(!s8b||!me)return;sc.fog.color.set('#1a1820');sc.background.set('#0c0c12');sc.fog.near=14;sc.fog.far=62;amb.intensity=.32;pov=true;
const L=mall11&&mall11.userData.L;if(L)L.position.set(me.x,(me.fy||0)+4,me.z);
if(T>s8bBuildQ){s8bBuildQ=T+.25;s8bChunkUpd(false)}s8bRunUpd(dt);
if(s8bGateM)s8bGateM.position.y+=((s8bGate?3.8:0)-s8bGateM.position.y)*Math.min(1,dt*1.2);if(s8bSecM&&s8bSeg){const a=s8bUV2(s8bSeg,(s8bSeg.u0+s8bSeg.u1)/2+(s8bSecOpen?4.5:0),.5);s8bSecM.position.x+=(TX11+a[0]-s8bSecM.position.x)*Math.min(1,dt*2);s8bSecM.position.z+=(a[1]-s8bSecM.position.z)*Math.min(1,dt*2);s8bSecM.userData.l.material.color.set(s8bSecOpen?'#30ff60':'#ff3020')}
s8bElUpd(dt);me.fy=s8bRide?me.fy:s8bFl*S8B_FH;
if(!s8bGo||cineCam||over)return;
if(typeof mpIsClient==='function'&&mpIsClient())mpApplyMks(dt);else s8bMks.forEach(K=>{s8bMkUpd(K,dt);if(K.o.g.visible){try{pose(K.o,dt)}catch(e){}K.o.g.position.y+=K.f*S8B_FH}});
const ch=s8bMks.some(K=>K.st==='chase');if(ch&&!s8bChase){s8bChase=true;try{s7cPlay('lms')}catch(e){}}if(s8bChase&&!ch){if(!s8bChaseT)s8bChaseT=T+5;if(T>s8bChaseT){s8bChase=false;s8bChaseT=0;try{s7cStop()}catch(e){}}}else s8bChaseT=0;
for(let i=s8bParts.length-1;i>=0;i--){const P=s8bParts[i];P.m.visible=Math.abs(P.x-me.x)<80&&Math.abs(P.z-me.z)<80;P.m.rotation.y+=dt*1.5;P.m.position.y=P.f*S8B_FH+1.1+Math.sin(T*3+i)*.12;if((s8bFl===P.f&&!s8bRide&&Math.hypot(me.x-P.x,me.z-P.z)<1.4)||P.forcePick){const byR=!!P.forcePick;mall11.remove(P.m);s8bParts.splice(i,1);if(!byR){try{mpPicked(P)}catch(e){}}if(typeof mpIsClient==='function'&&mpIsClient()&&!P.fake){tone(1200,1800,.3,'sine',.07);toast('🔌 ¡Agarraste un fusible!',1.4);continue}s8bGot++;tone(1200,1800,.3,'sine',.07);const hl=ch5Knock>-2;if(hl)ch5Knock--;if(s8bGot<S8B_NP){toast('🔌 ¡Fusible '+s8bGot+' de '+S8B_NP+'!'+(hl?' 💚 +1 vida':''),1.8)}else{s8bSt=1;toast('🔌 ¡Tienes los '+S8B_NP+' fusibles!',1.8);obj('🛗 Ve al PISO 3, a la esquina noreste: pon los fusibles en la puerta de SEGURIDAD')}}}
const F=s8bFr;if(F){if(!F.follow){if(T>s8bScrT){s8bScrT=T+11;if(s8bFl!==2||Math.hypot(me.x-F.x,me.z-F.z)>40){toast('🐒 «¡AYUDA! ¡Estoy en el piso 3, en la esquina noreste!»',1.6);tone(900,1400,.35,'sawtooth',.03)}}
if(s8bSecOpen&&s8bFl===2&&Math.hypot(me.x-F.x,me.z-F.z)<3.5){F.follow=true;toast('🐒 «¡Viniste! ¡Gracias! Te sigo…»',2);obj('⚡ Activa el interruptor del cuarto para abrir la salida')}}
else if(!F.ride&&F.fl===s8bFl){const d=Math.hypot(me.x-F.x,me.z-F.z);if(d>2.2){if(T>(F.pT||0)){F.pT=T+.5;F.path=s8bBFS(F.fl,F.x,F.z,me.x,me.z,20)||[]}const n=F.path&&F.path[0];if(n){const ex=n[0]-F.x,ez=n[1]-F.z,ed=Math.hypot(ex,ez);if(ed<.35)F.path.shift();else{const st=Math.min(ed,Math.min(5.4,d*1.6)*dt);F.x+=ex/ed*st;F.z+=ez/ed*st;F.yaw=Math.atan2(-ez,ex)}}else if(d>12){F.x=me.x-1;F.z=me.z}F.walking=true}else F.walking=false}
else if(!F.ride&&F.fl!==s8bFl&&!s8bRide){F.fl=s8bFl;F.x=me.x+.8;F.z=me.z}
try{pose(F,dt)}catch(e){}F.g.position.y+=F.ride?F.fy:F.fl*S8B_FH}
if(s8bSt>=3&&s8bGate&&s8bFl===0&&me.x>TX11+407.6&&Math.abs(me.z-400)<3){s8bGo=false;s8bSt=9}}
function s8bRunUpd(dt){if(!s8bRunB){try{const c=$('crh');if(!c)return;const b=document.createElement('div');b.id='s8run';b.style.cssText='position:absolute;right:16px;bottom:182px;width:88px;height:48px;border-radius:24px;background:rgba(200,110,40,.88);color:#fff;font:bold 13px system-ui;display:none;align-items:center;justify-content:center;text-align:center;touch-action:none;z-index:3';
b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!s8b||over)return;if(!s8bRunOn&&s8bSta<15){toast('😮‍💨 Estás muy cansado… espera un poco',1.2);return}s8bRunOn=!s8bRunOn;if(s8bRunOn)crouch=false});c.parentNode.appendChild(b);s8bRunB=b}catch(e){return}}
const show=s8b&&s8bGo&&!over;s8bRunB.style.display=show?'flex':'none';if(!show)return;if(crouch&&s8bRunOn)s8bRunOn=false;
if(s8bRunOn&&me&&me.walking){s8bSta-=15*dt;if(s8bSta<=0){s8bSta=0;s8bRunOn=false;toast('😮‍💨 ¡Te cansaste! Espera a recuperar el aire',1.6)}}else s8bSta=Math.min(100,s8bSta+(s8bRunOn?4:10)*dt);
const t=(s8bRunOn?'🏃 Corriendo ':'🏃 Correr ')+Math.round(s8bSta)+'%';if(s8bRunB.textContent!==t)s8bRunB.textContent=t;s8bRunB.style.background=s8bRunOn?'rgba(240,120,30,.98)':'rgba(200,110,40,.75)';s8bRunB.style.boxShadow=s8bRunOn?'0 0 14px #ffb060':'none'}
function s8bMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
function s8bBpm(){return 64}
function s8bArrow(tx,tz){const a=Math.atan2(-(tz-me.z),tx-me.x)-pyaw;const k=((Math.round(a/(Math.PI/4))%8)+8)%8;return['⬆️','↖️','⬅️','↙️','⬇️','↘️','➡️','↗️'][k]}
function s8bNav(){let tx=null,tz=null,tf=0,nm='';if(s8bSt==0&&s8bParts.length){let P=null,bd=1e9;s8bParts.forEach(q=>{const d=Math.hypot(q.x-me.x,q.z-me.z)+(q.f!==s8bFl?60:0);if(d<bd){bd=d;P=q}});tx=P.x;tz=P.z;tf=P.f;nm='🔌 '+s8bGot+'/'+S8B_NP+' en «'+P.nm+'»'}else if(s8bSt==1&&s8bSeg){const p=s8bSegFront();tx=TX11+p[0];tz=p[1];tf=2;nm='🚪 SEGURIDAD'}else if(s8bSt==2&&s8bSeg){const p=s8bSwPos();tx=TX11+p[0];tz=p[1];tf=2;nm='⚡'}else if(s8bSt==3){tx=TX11+410;tz=400;tf=0;nm='🚪 SALIDA'}if(tx==null)return'';
if(s8bRide)return'🛗 …';const dd=Math.round(Math.hypot(tx-me.x,tz-me.z));if(tf!==s8bFl)return nm+' · PISO '+(tf+1)+' '+s8bArrow(tx,tz)+' '+dd+' m · usa un 🛗';return nm+' '+s8bArrow(tx,tz)+' '+dd+' m'}
function s8bClean(){s8bHid.forEach(o=>o.visible=true);s8bHid=[];s8b=false;s8bGo=false;try{s7cStop()}catch(e){}s8bChase=false;crouch=false;s8bRunOn=false;s8bSta=100;if(s8bRunB)s8bRunB.style.display='none';if(me)me.fy=0;s8bRide=null;try{pov=s8bPov0}catch(e){}s8bMks.forEach(K=>{try{sc.remove(K.o.g)}catch(e){}});s8bMks=[];s8bMk=null;s8bParts.forEach(P=>{try{mall11.remove(P.m)}catch(e){}});s8bParts=[];if(s8bFr){try{sc.remove(s8bFr.g)}catch(e){}s8bFr=null}
Object.keys(s8bCh).forEach(k=>{const C=s8bCh[k];s8bDispose(C.sh);s8bDispose(C.inn)});s8bCh={};s8bEl.forEach(E=>{if(E.doors)E.doors.forEach(D=>{D.d.forEach(p=>s8bDispose(p));s8bDispose(D.ar)});s8bDispose(E.cab);E.cab=null;E.doors=null});if(mall11)mall11.visible=false}
async function s8bLines(L){for(const t of L){if(skipReq)break;CAP.textContent=t;await sleepS(3.1);if(over)return false}CAP.textContent='';return!over}
async function gameS8b(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',TX11-405,-396.5,'mk');me.mode='none';pyaw=0;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=64;try{localStorage.setItem('mm_cap',64)}catch(e){}capBtn();s8b=true;s8bGo=false;s8bSt=0;s8bGate=false;s8bSecOpen=false;s8bFl=0;s8bRide=null;s8bChase=false;crouch=false;s8bRunOn=false;s8bSta=100;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-2;s8bPov0=pov;pov=true;try{setFov()}catch(e){}
CAP.textContent='Cargando el centro comercial gigante…';await sleep(.05);
if(!mall11){s8bGrid();mall11=new THREE.Group();sc.add(mall11);const M=s8bMats();
const gw=new THREE.Group();gw.position.set(TX11-407.6,0,-400);mall11.add(gw);for(let i=0;i<10;i++){const sl=new THREE.Mesh(new THREE.BoxGeometry(.08,.34,6),M.met);sl.position.y=.2+i*.36;gw.add(sl)}
const gm=new THREE.Group();gm.position.set(TX11+407.6,0,400);mall11.add(gm);for(let i=0;i<10;i++){const sl=new THREE.Mesh(new THREE.BoxGeometry(.08,.34,6),M.met);sl.position.y=.2+i*.36;gm.add(sl)}const gl=new THREE.Mesh(new THREE.BoxGeometry(.15,.4,.6),M.red);gl.position.set(-.1,1.2,0);gm.add(gl);s8bGateM=gm;
for(const[sx,zc,nm]of[[-1,-400,'ENTRADA'],[1,400,'SALIDA']]){const w1=new THREE.Mesh(new THREE.BoxGeometry(.6,14.4,6),M.wall2);w1.position.set(TX11+sx*407.3,10.8,zc);mall11.add(w1);const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.6),M.sign(nm,false));sg.position.set(TX11+sx*406.9,4.2,zc);sg.rotation.y=-sx*Math.PI/2;mall11.add(sg)}
const street=new THREE.Mesh(new THREE.PlaneGeometry(14,30),new THREE.MeshStandardMaterial({color:'#1a1a22'}));street.rotation.x=-Math.PI/2;street.position.set(TX11+415,.005,400);mall11.add(street);
if(s8bSeg){const S=s8bSeg,m=(S.u0+S.u1)/2,a=s8bUV2(S,m,.5);const sd=new THREE.Mesh(new THREE.BoxGeometry(8.4,3.6,.25),M.sec);sd.position.set(TX11+a[0],2*S8B_FH+1.8,a[1]);sd.rotation.y=S.ry;mall11.add(sd);const sdl=new THREE.Mesh(new THREE.BoxGeometry(.4,.4,.1),new THREE.MeshBasicMaterial({color:'#ff3020'}));sdl.position.set(3,.2,-.18);sd.add(sdl);sd.userData.l=sdl;s8bSecM=sd;
const sp=s8bSwPos();const sw=new THREE.Group();sw.position.set(TX11+sp[0],2*S8B_FH,sp[1]);sw.rotation.y=S.ry;mall11.add(sw);const pn=new THREE.Mesh(new THREE.BoxGeometry(1.6,1.2,.15),M.dark);pn.position.set(0,1.4,.6);sw.add(pn);const lv=new THREE.Mesh(new THREE.BoxGeometry(.15,.5,.15),new THREE.MeshBasicMaterial({color:'#ff3020'}));lv.position.set(0,1.4,.45);sw.add(lv);sw.userData.lv=lv;s8bSwM=sw}
const hl=new THREE.HemisphereLight('#fff4e8','#3a3040',.6);mall11.add(hl);const L1=new THREE.PointLight('#fff0d8',1.1,26);mall11.add(L1);mall11.userData.L=L1}
s8bEl.forEach(E=>{E.f=0;E.y=0;E.mv=false;E.dir=1});if(s8bGateM)s8bGateM.position.y=0;if(s8bSwM)s8bSwM.userData.lv.material.color.set('#ff3020');
me.x=me.lx=TX11-405;me.z=me.lz=-396.5;me.fy=0;mall11.visible=true;s8bChunkUpd(true);CAP.textContent='';
s8bHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight)&&o.visible){let p=o,mine=false;while(p){if(p===mall11){mine=true;break}p=p.parent}if(!mine){o.visible=false;s8bHid.push(o)}}});try{if(!s7cTr.lms)s7cLd=false;s7cLoadTr()}catch(e){}
// fusibles: repartidos por cuadras cada vez más lejos (hacia la esquina noreste)
s8bParts=[];s8bGot=0;const used={};for(let q=0;q<S8B_NP;q++){const tgt=q*2.6;let S=null;for(let k=0;k<300&&!S;k++){const c=s8bStores[(Math.random()*s8bStores.length)|0];if(c.type==='seg'||used[c.i+'_'+c.j])continue;if(Math.abs(c.i+c.j-tgt)>1.2)continue;S=c}if(!S)S=s8bStores[(Math.random()*s8bStores.length)|0];used[S.i+'_'+S.j]=1;
let pt=null;for(let k=0;k<60;k++){const u=S.u0+1.5+Math.random()*(S.u1-S.u0-2.5),v=1.6+Math.random()*6.4;const p=s8bUV2(S,u,v),ii=s8bI(p[0],p[1]);if(ii>=0&&s8bWK[S.f][ii]){pt=p;break}}if(!pt)pt=s8bUV2(S,(S.u0+S.u1)/2,1.5);
const km=new THREE.Group();const g1=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.42,12),new THREE.MeshStandardMaterial({color:'#ffe070',transparent:true,opacity:.75,emissive:'#806000',roughness:.1}));g1.rotation.z=Math.PI/2;km.add(g1);[-1,1].forEach(k=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.12,12),new THREE.MeshStandardMaterial({color:'#c0c4cc',metalness:.9,roughness:.2}));c.rotation.z=Math.PI/2;c.position.x=k*.25;km.add(c)});const hal=new THREE.Mesh(new THREE.SphereGeometry(.5,12,8),new THREE.MeshBasicMaterial({color:'#ffd040',transparent:true,opacity:.15}));km.add(hal);
km.position.set(TX11+pt[0],S.f*S8B_FH+1.1,pt[1]);mall11.add(km);s8bParts.push({m:km,x:TX11+pt[0],z:pt[1],f:S.f,nm:S.nm,S})}
const cp=s8bSeg?s8bUV2(s8bSeg,(s8bSeg.u0+s8bSeg.u1)/2,5):[390,390];s8bFr=mkChar('#d88a3a',TX11+cp[0],cp[1],'mk');chars=chars.filter(q=>q!==s8bFr);s8bFr.x=s8bFr.lx=TX11+cp[0];s8bFr.z=s8bFr.lz=cp[1];s8bFr.fl=2;s8bFr.follow=false;s8bFr.ride=false;s8bFr.mode='none';
s8bMks=[];for(let k=0;k<S8B_NMK;k++){const f=k%3,p=s8bWalkPt(f,me.x+60,me.z+60,100,40)||[me.x+80,me.z];s8bMks.push(s8bMkNew(f,p[0],p[1]))}s8bMk=s8bMks[0];
const K0=s8bMks.find(K=>K.f===1)||s8bMk;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🐒 TEMPORADA 8 · CAPÍTULO 2';await sleep(2.2);CAP.textContent='LA TIENDA';await sleep(2.4);CAP.className='';CAP.textContent='';
cineCam=dt=>{handsG.visible=false;V1.set(TX11-394,3,-407);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX11-400,7.5,-400)};skipOn();await fadeTo(0,1.2);
const kSave=[K0.o.x,K0.o.z,K0.f];K0.o.x=TX11-400;K0.o.z=-394.6;K0.f=1;K0.yaw=-Math.PI/2;K0.o.yaw=K0.o.tyaw=-Math.PI/2;K0.o.g.visible=true;try{pose(K0.o,.016)}catch(e){}K0.o.g.position.y+=S8B_FH;
if(!await s8bLines(['Seguiste los gritos hasta un centro comercial GIGANTE y abandonado.','Es tan grande como el más grande del mundo: cuadras y cuadras de tiendas, en 3 pisos.','🐒 «¡AYUDA! ¡Estoy encerrado en el piso 3… en la esquina del otro lado!»'])){skipOff();return}
CAP.className='furia';CAP.textContent='Y arriba, junto al barandal… algo te estaba mirando.';tone(60,40,1.4,'sawtooth',.08);await sleepS(3);CAP.className='';
if(!await s8bLines(['🧍 MANIKI. Pero no es uno solo… hay MUCHÍSIMOS, en todos los pisos.','Si te VEN, te persiguen. Si corres cerca, te ESCUCHAN.','Agáchate 🧎 para no hacer ruido y escóndete en los 🛗 elevadores.'])){skipOff();return}skipOff();cineCam=null;K0.o.x=kSave[0];K0.o.z=kSave[1];K0.f=kSave[2];K0.o.g.visible=false;
s8bGo=true;obj('🔌 Junta los '+S8B_NP+' fusibles · sigue la flecha de arriba · usa los 🛗 elevadores');
await until(()=>over||s8bSt===9);if(over)return;
s8bGo=false;try{s7cStop()}catch(e){}cineCam=dt=>{handsG.visible=false;V1.set(TX11+416,2.4,404);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX11+409,1.5,400)};if(s8bFr){s8bFr.x=TX11+410;s8bFr.z=401;s8bFr.fl=0;s8bFr.ride=false;try{pose(s8bFr,.016)}catch(e){}}
CAP.className='furia';CAP.textContent='¡ESCAPARON!';await sleep(2);CAP.className='';
if(!await s8bLines(['Tú y el otro mono salieron corriendo a la calle.','🐒 «Me llamo Coco. Pensé que era el último…»','🐒 «Los monstruos no llegaron solos. Alguien los está mandando… y sé dónde se esconde.»']))return;
unlock('s8_2');await fadeTo(1,1);cineCam=null;s8bClean();await fadeTo(0,.3);
showMenu('🐒 TEMPORADA 8 · CAPÍTULO 2','LA TIENDA\nSeguiste los gritos hasta un centro comercial tan grande como el más grande del mundo.\nHabía muchísimos Manikis en los 3 pisos, pero te agachaste, te escondiste en los elevadores y juntaste los fusibles.\nRescataste al otro mono, Coco, y escaparon juntos por la esquina del otro lado.\nCoco dice que alguien está mandando a los monstruos…\nContinuará: Temporada 8 · Capítulo 3.','Jugar otra vez',null)}
