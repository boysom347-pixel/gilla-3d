/* ---------- TEMPORADA 8 · capítulo 3: EL CUMPLEAÑOS DE KIKO ---------- */
var TX12=31000,s8c=false,s8cGo=false,s8cG=null,s8cHid=[],s8cPh=0,s8cNpc=[],s8cKiko=null,s8cMon=null,s8cLights=[],s8cPL=null,s8cFx=[],s8cTalked={},s8cConsHP=3,s8cCons=null,s8cFin=null,s8cPov0=true,s8cHat=null,s8cCake=null,s8cWarnT=0,s8cGar=null,s8cEmerg=null,s8cKey=false,s8cLockT=0,s8cMinis=[],s8cDiary=null,s8cKeyM=null,s8cProps=[],s8cPropsG=null,s8cDes=null,s8cSlices=[],s8cCakeHits=0,s8cFace=null;
const S8C_R=[[0,20,-8,8],[19,35,-1.4,1.4],[34,46,-7,7],[38.6,41.4,6,21],[30,50,20,34],[23,31,1.4,9],[26,28,.4,2.6]];
const S8C_ROOM=[[0,20,-8,8],[20,34,-1.4,1.4],[34,46,-7,7],[38.6,41.4,7,20],[30,50,20,34],[23,31,1.4,9]];
const S8C_DOOR={'0-1':[20,0],'1-2':[34,0],'2-3':[40,7],'3-4':[40,20],'1-5':[27,1.4]};
const S8C_ADJ=[[1],[0,2,5],[1,3],[2,4],[3],[1]];
function s8cOK(x,z){const lx=x-TX12,m=.35;if(typeof modFly!=='undefined'&&modFly)return lx>-2&&lx<52&&z>-10&&z<36;
if(!s8cKey&&lx>38&&lx<42&&z>19.2)return false;for(const r of S8C_R)if(lx>r[0]+m&&lx<r[1]-m&&z>r[2]+m&&z<r[3]-m)return true;return false}
function s8cRoomOf(x,z){const lx=x-TX12;for(let i=0;i<S8C_ROOM.length;i++){const r=S8C_ROOM[i];if(lx>=r[0]&&lx<=r[1]&&z>=r[2]&&z<=r[3])return i}return -1}
function s8cTex(w,h,draw){try{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');if(!x||!x.fillRect)return null;draw(x,w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}catch(e){return null}}
function s8cMat(col,o){return new THREE.MeshStandardMaterial(Object.assign({color:col,roughness:.8},o||{}))}
function s8cBox(G,w,h,d,mat,x,y,z,ry){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);if(ry)m.rotation.y=ry;G.add(m);return m}
function s8cCyl(G,r1,r2,h,mat,x,y,z,seg){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg||14),mat);m.position.set(x,y,z);G.add(m);return m}
function s8cSph(G,r,mat,x,y,z,sx,sy,sz){const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),mat);m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);G.add(m);return m}
/* ---------- 🎉 EL PIÑATÓN (monstruo nuevo) ---------- */
function mkPinaton(){const g=new THREE.Group();g.rotation.order='YXZ';const root=new THREE.Group();g.add(root);
const COLS=['#ff4fa0','#ffd23f','#3ad1ff','#7cff6b','#b36bff','#ff7a2f'];const PM=COLS.map(c=>s8cMat(c,{roughness:.95}));
const body=new THREE.Group();body.position.y=2.35;root.add(body);
s8cSph(body,.86,PM[0]);
// tiras de papel: anillos de colores siguiendo la forma de la bola
for(let i=0;i<9;i++){const hh=-.78+i*.195,rr=Math.sqrt(Math.max(.02,.86*.86-hh*hh))+.03;const rg=new THREE.Group();rg.position.y=hh;rg.rotation.y=5.34;body.add(rg);const t=new THREE.Mesh(new THREE.TorusGeometry(rr,.045,6,28,4.4),PM[i%COLS.length]);t.rotation.x=Math.PI/2;rg.add(t)}
// flecos de papel por todo el cuerpo
for(let i=0;i<70;i++){const u=Math.random()*2-1,a=Math.random()*6.283,s=Math.sqrt(1-u*u);const dir=new THREE.Vector3(s*Math.cos(a),u,s*Math.sin(a));if(dir.x>.55&&Math.abs(dir.y)<.6)continue;const f=new THREE.Mesh(new THREE.ConeGeometry(.05,.24,4),PM[(Math.random()*6)|0]);f.position.copy(dir.clone().multiplyScalar(.9));f.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);body.add(f)}
// picos de piñata con rayas y borlas
const spikes=[];[[0,1,0],[-.3,.75,.62],[-.3,.75,-.62],[-.85,.35,0],[.05,.5,.95],[.05,.5,-.95],[-.55,-.35,.75],[-.55,-.35,-.75]].forEach((d,k)=>{const dir=new THREE.Vector3(...d).normalize();const sp=new THREE.Group();sp.position.copy(dir.clone().multiplyScalar(.7));sp.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);body.add(sp);
const L=k===0?1.05:.85;for(let j=0;j<4;j++){const r0=.3*(1-j/4),r1=.3*(1-(j+1)/4);const c=new THREE.Mesh(new THREE.CylinderGeometry(Math.max(.02,r1),r0,L/4,12),PM[(k+j)%COLS.length]);c.position.y=L/8+j*L/4;sp.add(c)}
const tas=new THREE.Group();tas.position.y=L;sp.add(tas);for(let j=0;j<4;j++){const st=new THREE.Mesh(new THREE.BoxGeometry(.03,.38,.012),PM[(k+j+2)%COLS.length]);st.position.set(Math.cos(j*1.57)*.04,.17,Math.sin(j*1.57)*.04);st.rotation.z=(j-1.5)*.25;tas.add(st)}spikes.push({sp,tas,ph:k*1.3})});
// cara de mono: corazón gris, ojos huecos, boca enorme con dientes
const GR=s8cMat('#c6c9cf'),BK=s8cMat('#08080a',{roughness:.4}),WH=s8cMat('#f4f1e6',{roughness:.5}),RED=s8cMat('#9a0d14',{roughness:.35});
s8cSph(body,.3,GR,.68,.2,-.2,.5,1,1);s8cSph(body,.3,GR,.68,.2,.2,.5,1,1);s8cSph(body,.42,GR,.66,-.18,0,.5,.8,1.15);
[-1,1].forEach(k=>{s8cSph(body,.15,BK,.86,.22,k*.2,.45,1.1,1);const p=s8cSph(body,.035,new THREE.MeshBasicMaterial({color:'#ff2020'}),.93,.2,k*.2)});
const mouth=new THREE.Group();mouth.position.set(.88,-.2,0);body.add(mouth);s8cSph(mouth,.27,BK,0,0,0,.25,.6,1.25);
for(let j=0;j<9;j++){const z=-.28+j*.07;const t1=new THREE.Mesh(new THREE.ConeGeometry(.032,.11,4),WH);t1.position.set(.04,.1,z);t1.rotation.z=Math.PI;mouth.add(t1);const t2=new THREE.Mesh(new THREE.ConeGeometry(.03,.1,4),WH);t2.position.set(.04,-.11,z+.035);mouth.add(t2)}
// dulces que se le caen de la boca y manchas
const candy=[];for(let j=0;j<7;j++){const c=s8cSph(body,.045+Math.random()*.03,s8cMat(COLS[j%6],{roughness:.2}),.9,-.38-Math.random()*.25,(Math.random()-.5)*.4);candy.push(c)}
for(let j=0;j<6;j++){const a=1+Math.random()*4.28,u=(Math.random()-.5)*1.2;const r=Math.sqrt(1-u*u/1.6)*.84;s8cSph(body,.09+Math.random()*.06,RED,Math.cos(a)*r,u*.7,Math.sin(a)*r,1,1,.3)}
// cuerda de donde colgaba
const rope=s8cCyl(body,.04,.04,.8,s8cMat('#8a6a3a'),0,1.1,0,6);
// patas: 4 patas largas de papel enrollado con rayas
const legs=[];[[.38,.42],[.38,-.42],[-.38,.42],[-.38,-.42]].forEach((p,k)=>{const hip=new THREE.Group();hip.position.set(p[0],1.75,p[1]);root.add(hip);const up=new THREE.Group();hip.add(up);
for(let j=0;j<5;j++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,.2,10),PM[(j+k)%COLS.length]);c.position.y=-.1-j*.2;up.add(c)}
const kn=new THREE.Group();kn.position.y=-1;up.add(kn);s8cSph(kn,.12,PM[(k+3)%6]);for(let j=0;j<5;j++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.07,.075,.17,10),PM[(j+k+1)%COLS.length]);c.position.y=-.085-j*.17;kn.add(c)}
const ft=new THREE.Group();ft.position.y=-.85;kn.add(ft);s8cSph(ft,.15,GR,.08,-.02,0,1.4,.45,1);for(let j=0;j<4;j++){const t=new THREE.Mesh(new THREE.ConeGeometry(.03,.14,4),GR);t.rotation.z=-Math.PI/2;t.position.set(.27,-.04,(j-1.5)*.07);ft.add(t)}
legs.push({hip,up,kn,ft,ph:k%2?Math.PI:0,side:p[1]>0?1:-1})});
// brazos de serpentina con manos de mono
const arms=[];[-1,1].forEach(k=>{const sh=new THREE.Group();sh.position.set(.1,2.6,k*.85);root.add(sh);const segs=[];let par=sh;for(let j=0;j<6;j++){const s=new THREE.Group();s.position.y=j?-.26:0;par.add(s);const m=new THREE.Mesh(new THREE.BoxGeometry(.07,.28,.16),PM[(j+(k>0?2:0))%6]);m.position.y=-.13;s.add(m);segs.push(s);par=s}
const hd=new THREE.Group();hd.position.y=-.3;par.add(hd);s8cSph(hd,.12,GR,0,-.05,0,1,1.2,.8);for(let j=0;j<4;j++){const f=new THREE.Mesh(new THREE.CylinderGeometry(.022,.016,.22,6),GR);f.position.set((j-1.5)*.05,-.2,0);f.rotation.z=(j-1.5)*.15;hd.add(f)}arms.push({sh,segs,k})});
const M={g,root,body,legs,arms,spikes,candy,mouth,rope,x:0,z:0,yaw:0,ph:0,walking:false,type:'pin'};return M}
function s8cMonPose(M,dt){M.g.position.set(M.x,M.fy||0,M.z);M.g.rotation.y=M.yaw;const w=M.walking;M.ph+=dt*(w?7.5:1.6);const p=M.ph;
M.body.position.y=2.35+(w?Math.abs(Math.sin(p))*.12:Math.sin(p)*.03);M.body.rotation.z=w?Math.sin(p)*.08:0;M.body.rotation.x=Math.sin(p*.5)*.06;
M.legs.forEach(L=>{const s=Math.sin(p+L.ph);L.up.rotation.z=w?s*.45:0;L.up.rotation.x=L.side*.22;L.kn.rotation.z=w?-Math.max(0,-Math.cos(p+L.ph))*.9:0;L.kn.rotation.x=-L.side*.3;L.ft.rotation.z=-L.up.rotation.z-L.kn.rotation.z});
M.arms.forEach(A=>{A.sh.rotation.x=A.k*(.35+Math.sin(p*.7+A.k)*.15);A.segs.forEach((s,j)=>{s.rotation.z=Math.sin(p*1.3+j*.7+A.k)*(w?.28:.12)+(M.reach?-.25:0)})});
M.spikes.forEach(S=>{S.tas.rotation.z=Math.sin(T*4+S.ph)*.35;S.tas.rotation.x=Math.cos(T*3.3+S.ph)*.3});M.mouth.scale.y=1+Math.max(0,Math.sin(T*(w?9:3)))*.35}
/* ---------- la casa ---------- */
function s8cBuild(){const G=new THREE.Group();G.position.x=TX12;
const wood=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#8a5a34';x.fillRect(0,0,w,h);for(let i=0;i<8;i++){x.fillStyle=i%2?'#7d5030':'#936238';x.fillRect(0,i*16,w,15);x.fillStyle='rgba(0,0,0,.25)';x.fillRect((i*37)%w,i*16,2,16)}});
const tile=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#e8e4da';x.fillRect(0,0,w,h);x.fillStyle='#bdb7aa';for(let i=0;i<=4;i++){x.fillRect(i*32-1,0,2,h);x.fillRect(0,i*32-1,w,2)}});
const conc=s8cTex(128,128,(x,w,h)=>{x.fillStyle='#6b6d70';x.fillRect(0,0,w,h);for(let i=0;i<400;i++){x.fillStyle='rgba('+(Math.random()<.5?0:255)+',0,0,.05)';x.fillRect(Math.random()*w,Math.random()*h,3,3)}x.fillStyle='rgba(20,20,20,.5)';x.fillRect(40,70,50,6)});
const paper=(a,b)=>s8cTex(64,128,(x,w,h)=>{x.fillStyle=a;x.fillRect(0,0,w,h);x.fillStyle=b;for(let i=0;i<4;i++)x.fillRect(i*16+5,0,5,h)});
const MW=[s8cMat('#e7c3d8',{map:paper('#f2cfe2','#e5b6cf')}),s8cMat('#d9d2b8',{map:paper('#e3dcc2','#d2caae')}),s8cMat('#cfe0e6',{map:paper('#d8eaf0','#c2d6dd')}),s8cMat('#c9c2b2'),s8cMat('#8b8d90',{map:conc}),s8cMat('#f5c6dc',{map:paper('#ffd6ea','#f7b8d6')})];
const FL=[s8cMat('#8a5a34',{map:wood}),s8cMat('#8a5a34',{map:wood}),s8cMat('#e8e4da',{map:tile}),s8cMat('#8a5a34',{map:wood}),s8cMat('#6b6d70',{map:conc}),s8cMat('#b48ab8')];
const CH=[4.2,3.6,3.6,3.6,4.4,3.4];
S8C_ROOM.forEach((r,i)=>{const w=r[1]-r[0],d=r[3]-r[2];const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),FL[i]);f.rotation.x=-Math.PI/2;f.position.set((r[0]+r[1])/2,.01,(r[2]+r[3])/2);if(FL[i].map){FL[i].map.repeat.set(w/3,d/3)}G.add(f);const c=new THREE.Mesh(new THREE.PlaneGeometry(w,d),s8cMat('#e9e4dc'));c.rotation.x=Math.PI/2;c.position.set(f.position.x,CH[i],f.position.z);G.add(c)});
const wall=(x0,z0,x1,z1,i)=>{const L=Math.hypot(x1-x0,z1-z0);if(L<.05)return;const m=new THREE.Mesh(new THREE.BoxGeometry(L,CH[i],.2),MW[i]);m.position.set((x0+x1)/2,CH[i]/2,(z0+z1)/2);m.rotation.y=-Math.atan2(z1-z0,x1-x0);G.add(m);const b=new THREE.Mesh(new THREE.BoxGeometry(L,.14,.24),s8cMat('#f4f0e8'));b.position.set(m.position.x,.07,m.position.z);b.rotation.y=m.rotation.y;G.add(b)};
wall(0,-8,0,8,0);wall(0,8,20,8,0);wall(0,-8,20,-8,0);wall(20,-8,20,-1.4,0);wall(20,1.4,20,8,0);
wall(20,-1.4,34,-1.4,1);wall(20,1.4,26,1.4,1);wall(28,1.4,34,1.4,1);wall(23,1.4,23,9,5);wall(31,1.4,31,9,5);wall(23,9,31,9,5);
wall(34,-7,34,-1.4,2);wall(34,1.4,34,7,2);wall(46,-7,46,7,2);wall(34,-7,46,-7,2);wall(34,7,38.6,7,2);wall(41.4,7,46,7,2);
wall(38.6,7,38.6,20,3);wall(41.4,7,41.4,20,3);
wall(30,20,38.6,20,4);wall(41.4,20,50,20,4);wall(30,34,50,34,4);wall(30,20,30,34,4);wall(50,20,50,34,4);
// marcos de puertas
[[20,0,1],[34,0,1],[40,7,0],[40,20,0],[27,1.4,0]].forEach(([x,z,vert])=>{const fm=s8cMat('#f4f0e8');[-1,1].forEach(k=>s8cBox(G,.26,3,.26,fm,x+(vert?0:k*1.4),1.5,z+(vert?k*1.4:0)));s8cBox(G,vert?.26:3.06,.24,vert?3.06:.26,fm,x,3,z)});
/* sala: la fiesta */
const BAL=['#ff4fa0','#ffd23f','#3ad1ff','#7cff6b','#b36bff','#ff7a2f','#ffffff'];
for(let i=0;i<26;i++){const x=1+Math.random()*18,z=-7.4+Math.random()*14.8,y=3.3+Math.random()*.6;const b=s8cSph(G,.28,s8cMat(BAL[i%7],{roughness:.25,metalness:.05}),x,y,z,1,1.18,1);s8cCyl(G,.06,.02,.09,b.material,x,y-.36,z,6);const st=s8cCyl(G,.006,.006,1.4,s8cMat('#ffffff'),x,y-1.1,z,4)}
s8cPropsG=new THREE.Group();s8cProps=[];for(let i=0;i<14;i++){const x=.6+Math.random()*18.6,z=Math.random()<.5?-7.3+Math.random()*.8:6.5+Math.random()*.8;const bg=new THREE.Group();bg.position.set(TX12+x,.3,z);s8cPropsG.add(bg);const bm=s8cSph(bg,.26,s8cMat(BAL[i%7],{roughness:.25}),0,0,0,1,1.12,1);s8cCyl(bg,.05,.02,.08,bm.material,0,-.32,0,6);s8cCyl(bg,.005,.005,.6,s8cMat('#ffffff'),0,-.66,0,4);s8cProps.push({m:bg,r:.3,h:.3,top:3.8,kind:'balloon',home:[TX12+x,.3,z]})}
// guirnaldas de banderitas y foquitos
const flags=s8cMat('#fff');for(let s=0;s<3;s++){const z0=-6+s*6;for(let i=0;i<24;i++){const x=.5+i*.8,y=3.75-Math.sin(i/23*Math.PI)*.55;const f=new THREE.Mesh(new THREE.ConeGeometry(.18,.34,3),s8cMat(BAL[(i+s)%6]));f.rotation.z=Math.PI;f.position.set(x,y-.18,z0);G.add(f)}}
const bulbs=[];for(let i=0;i<40;i++){const a=i/40,x=a<.5?a*2*20:20,z=a<.5?7.8:7.8-(a-.5)*2*15.6;const bm=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),new THREE.MeshBasicMaterial({color:BAL[i%6]}));bm.position.set(Math.min(19.8,Math.max(.2,a<.5?x:19.8)),3.85+Math.sin(i)*.08,a<.5?7.8:z);G.add(bm);bulbs.push(bm)}
// letrero
const sign=s8cTex(512,96,(x,w,h)=>{x.fillStyle='#2a1a3a';x.fillRect(0,0,w,h);const t='¡FELIZ CUMPLE, KIKO!';x.font='bold 54px sans-serif';x.textAlign='center';x.textBaseline='middle';for(let i=0;i<t.length;i++){x.fillStyle=BAL[i%6];x.fillText(t[i],40+i*(432/(t.length-1)),h/2+(i%2?4:-4))}});
const sg=new THREE.Mesh(new THREE.PlaneGeometry(6,1.1),new THREE.MeshBasicMaterial({map:sign}));sg.position.set(.13,2.9,0);sg.rotation.y=Math.PI/2;G.add(sg);
// mesa con mantel, pastel de 3 pisos y velas
const tbl=new THREE.Group();tbl.position.set(5,0,0);G.add(tbl);const cloth=s8cTex(64,64,(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.fillStyle='#ff9fc8';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)x.fillRect(i*8,j*8,8,8)});
s8cBox(tbl,1.6,.08,3.4,s8cMat('#fff',{map:cloth}),0,.86,0);s8cBox(tbl,1.64,.5,3.44,s8cMat('#ffd0e4'),0,.6,0);[[-.7,-1.5],[.7,-1.5],[-.7,1.5],[.7,1.5]].forEach(p=>s8cCyl(tbl,.05,.05,.86,s8cMat('#6a4a2a'),p[0],.43,p[1],8));
const cake=new THREE.Group();cake.position.set(0,.9,0);tbl.add(cake);const fro=[s8cMat('#ff8fc0',{roughness:.4}),s8cMat('#fff4f8',{roughness:.4}),s8cMat('#b36bff',{roughness:.4})];
[[.55,.3],[.42,.28],[.3,.26]].forEach((t,i)=>{const y=[.15,.44,.71][i];s8cCyl(cake,t[0],t[0],t[1],fro[i],0,y,0,24);const ic=new THREE.Mesh(new THREE.TorusGeometry(t[0],.035,6,24),fro[(i+1)%3]);ic.rotation.x=Math.PI/2;ic.position.y=y+t[1]/2;cake.add(ic);for(let j=0;j<10;j++){const a=j/10*6.283;s8cSph(cake,.045,fro[(i+1)%3],Math.cos(a)*t[0],y-t[1]/2+.02,Math.sin(a)*t[0])}});
const flames=[];for(let j=0;j<7;j++){const a=j/7*6.283;const cx=Math.cos(a)*.18,cz=Math.sin(a)*.18;s8cCyl(cake,.022,.022,.2,s8cMat(BAL[j%6]),cx,.94,cz,6);const fl=new THREE.Mesh(new THREE.ConeGeometry(.03,.09,8),new THREE.MeshBasicMaterial({color:'#ffcf40'}));fl.position.set(cx,1.08,cz);cake.add(fl);flames.push(fl)}
s8cCake={g:cake,flames,x:TX12+5,z:0};
// platos, vasos y regalos
for(let j=0;j<6;j++){const z=-1.4+j*.56;s8cCyl(tbl,.13,.13,.02,s8cMat('#fff'),-.55,.91,z,16);s8cCyl(tbl,.05,.04,.16,s8cMat(BAL[j%6],{roughness:.3}),.55,.98,z,10)}
[[2.2,-6.6],[3,-6.8],[2.6,-5.9],[9,6.6],[9.8,6.9],[2,6.5],[12,-6.8],[17.5,5.5]].forEach((p,i)=>{const s=.4+Math.random()*.35;const gb=new THREE.Group();gb.position.set(TX12+p[0],s/2,p[1]);gb.rotation.y=Math.random();s8cPropsG.add(gb);s8cProps.push({m:gb,r:s*.75,h:s/2,kind:'box',home:[TX12+p[0],s/2,p[1]]});s8cBox(gb,s,s,s,s8cMat(BAL[(i+2)%6]),0,0,0);s8cBox(gb,s+.02,s+.02,.08,s8cMat(BAL[(i+4)%6]),0,0,0);s8cBox(gb,.08,s+.02,s+.02,s8cMat(BAL[(i+4)%6]),0,0,0);[-1,1].forEach(k=>{const bw=new THREE.Mesh(new THREE.TorusGeometry(.08,.025,6,12),s8cMat(BAL[(i+4)%6]));bw.position.set(k*.07,s/2+.05,0);bw.rotation.y=Math.PI/2;gb.add(bw)})});
// mesa de postres con pedazos de pastel
const dt2=new THREE.Group();dt2.position.set(9,0,-6.2);G.add(dt2);s8cBox(dt2,2.2,.06,.9,s8cMat('#fff',{map:cloth}),0,.86,0);s8cBox(dt2,2.24,.4,.94,s8cMat('#c9f0ff'),0,.65,0);[[-1,-.4],[1,-.4],[-1,.4],[1,.4]].forEach(q=>s8cCyl(dt2,.04,.04,.86,s8cMat('#6a4a2a'),q[0],.43,q[1],6));
const dsg=s8cTex(160,40,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#ff4fa0';x.font='bold 22px sans-serif';x.textAlign='center';x.fillText('🍰 POSTRES',w/2,29)});const dl=new THREE.Mesh(new THREE.PlaneGeometry(.9,.22),new THREE.MeshBasicMaterial({map:dsg}));dl.position.set(0,.66,.48);dt2.add(dl);
s8cSlices=[];for(let j=0;j<5;j++){const x=-.85+j*.42;s8cCyl(dt2,.15,.15,.02,s8cMat('#fff'),x,.9,0,16);const sl=new THREE.Group();sl.position.set(TX12+9+x,.97,-6.2);s8cPropsG.add(sl);
 const w=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.12,12,1,false,0,1.1),s8cMat('#ff8fc0',{roughness:.4}));sl.add(w);const tp=new THREE.Mesh(new THREE.CylinderGeometry(.135,.135,.03,12,1,false,0,1.1),s8cMat('#fff4f8',{roughness:.4}));tp.position.y=.075;sl.add(tp);s8cSph(sl,.025,s8cMat('#e02030'),.06,.1,.04);
 const P={kind:'slice',m:sl,r:.2,h:.07,home:[TX12+9+x,.97,-6.2]};s8cProps.push(P);s8cSlices.push(P)}
s8cDes={x:TX12+9,z:-6.2};
// sillón, tele y lámpara
const sofa=new THREE.Group();sofa.position.set(15.5,0,-6.6);G.add(sofa);const SF=s8cMat('#5a6fb0');s8cBox(sofa,3.2,.5,1.1,SF,0,.35,0);s8cBox(sofa,3.2,.8,.3,SF,0,.85,-.42);[-1,1].forEach(k=>s8cBox(sofa,.3,.65,1.1,SF,k*1.6,.6,0));[-1,0,1].forEach(k=>s8cBox(sofa,.95,.16,.8,s8cMat('#6d84c8'),k,.68,.08));
const tv=new THREE.Group();tv.position.set(15.5,0,7.4);G.add(tv);s8cBox(tv,2.4,.6,.6,s8cMat('#3a2a20'),0,.3,0);s8cBox(tv,1.9,1.1,.08,s8cMat('#111'),0,1.25,0);const scr=s8cBox(tv,1.75,.95,.02,new THREE.MeshBasicMaterial({color:'#2a4aa0'}),0,1.25,-.05);
const lmp=new THREE.Group();lmp.position.set(19,0,-7.3);G.add(lmp);s8cCyl(lmp,.2,.25,.05,s8cMat('#333'),0,.03,0);s8cCyl(lmp,.025,.025,1.6,s8cMat('#333'),0,.82,0);s8cCyl(lmp,.18,.32,.35,s8cMat('#f3e2b8',{emissive:'#6a5020'}),0,1.7,0);
// cuadros en el pasillo
for(let i=0;i<4;i++){const x=22+i*3.4;const fr=s8cTex(64,48,(c,w,h)=>{c.fillStyle='#7aa0c8';c.fillRect(0,0,w,h);c.fillStyle='#4a8a3a';c.fillRect(0,30,w,18);c.fillStyle='#52b43a';c.beginPath();c.arc(20+i*6,26,7,0,6.3);c.fill()});const p=s8cBox(G,.9,.7,.05,s8cMat('#fff',{map:fr}),x,1.8,1.3*(i%2?1:-1));s8cBox(G,1,.8,.03,s8cMat('#4a3020'),x,1.8,1.32*(i%2?1:-1))}
/* cocina */
const CT=s8cMat('#e8e8ea',{roughness:.3}),CB=s8cMat('#7a9ab0');for(let i=0;i<5;i++){s8cBox(G,1.6,.9,.7,CB,35.2+i*1.65+.6,.45,-6.6);s8cBox(G,1.62,.06,.74,CT,35.2+i*1.65+.6,.93,-6.6);s8cBox(G,1.5,.7,.4,CB,35.2+i*1.65+.6,2.3,-6.78)}
s8cBox(G,.9,2.1,.8,s8cMat('#dfe3e8',{metalness:.4,roughness:.3}),45.4,1.05,5.6);s8cBox(G,.02,.6,.04,s8cMat('#888'),44.94,1.3,5.3);
const isl=s8cBox(G,3,.9,1.3,CB,40,.45,1.2);s8cBox(G,3.05,.06,1.35,CT,40,.93,1.2);for(let i=0;i<4;i++)s8cCyl(G,.18,.18,.06,s8cMat('#c0c0c0',{metalness:.6}),38.9+i*.75,.98,1.2,12);
/* pasillo al garaje: foco rojo de emergencia */
s8cEmerg=s8cSph(G,.12,new THREE.MeshBasicMaterial({color:'#400000'}),40,3.4,13.5);
/* el cuarto de Kiko */
const bed=new THREE.Group();bed.position.set(24.6,0,6.4);G.add(bed);s8cBox(bed,2,.45,3,s8cMat('#6a4a3a'),0,.25,0);s8cBox(bed,1.9,.25,2.9,s8cMat('#ffffff'),0,.58,0);s8cBox(bed,1.95,.1,2.1,s8cMat('#ff9fc8'),0,.72,.4);s8cBox(bed,1.2,.2,.5,s8cMat('#fff4f8'),0,.78,-1.15);s8cBox(bed,2,1.1,.12,s8cMat('#6a4a3a'),0,.75,-1.5);
s8cSph(bed,.22,s8cMat('#b36bff'),.5,.92,.2);s8cSph(bed,.14,s8cMat('#b36bff'),.5,1.2,.2);s8cSph(bed,.2,s8cMat('#9eafc2'),-.4,.9,.6);
const desk=new THREE.Group();desk.position.set(29.6,0,7.9);G.add(desk);s8cBox(desk,2,.08,.9,s8cMat('#a07850'),0,.8,0);[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]].forEach(q=>s8cBox(desk,.08,.8,.08,s8cMat('#80603c'),q[0],.4,q[1]));
const diary=new THREE.Group();diary.position.set(0,.86,0);desk.add(diary);s8cBox(diary,.42,.06,.32,s8cMat('#ff4fa0'),0,0,0);s8cBox(diary,.4,.05,.3,s8cMat('#fff8e8'),0,.035,0);const lk=s8cSph(diary,.035,s8cMat('#ffd23f',{metalness:.8,roughness:.2}),.21,0,0);
const halo=new THREE.Mesh(new THREE.SphereGeometry(.4,12,8),new THREE.MeshBasicMaterial({color:'#ffd23f',transparent:true,opacity:.18}));halo.position.y=.1;diary.add(halo);s8cDiary={g:diary,halo,x:TX12+29.6,z:7.9};
s8cBox(desk,.5,.6,.4,s8cMat('#e8d8c0'),.6,1.15,.1);
['EL ORIGINAL','MANIKI','EL MINERO','PIÑATÓN'].forEach((n,i)=>{const t=s8cTex(96,128,(x,w,h)=>{x.fillStyle='#1a1020';x.fillRect(0,0,w,h);x.fillStyle=['#9eafc2','#d8d0c8','#7a3b3f','#ff4fa0'][i];x.beginPath();x.arc(48,55,26,0,6.3);x.fill();x.fillStyle='#000';x.fillRect(36,48,8,10);x.fillRect(52,48,8,10);x.fillStyle='#fff';for(let k=0;k<6;k++)x.fillRect(34+k*5,68,3,6);x.fillStyle='#ff4fa0';x.font='bold 12px sans-serif';x.textAlign='center';x.fillText(n,48,108);x.fillStyle='#ffd23f';x.font='bold 10px sans-serif';x.fillText('♥ MÍO ♥',48,122)});
const pz=s8cBox(G,1,1.3,.03,s8cMat('#fff',{map:t}),24.2+i*1.9,2.1,8.86)});
const cl=new THREE.Group();cl.position.set(30.6,0,3.4);G.add(cl);s8cBox(cl,.6,2.4,1.8,s8cMat('#c49a6c'),0,1.2,0);s8cBox(cl,.02,2.2,.02,s8cMat('#333'),-.31,1.2,0);
/* puerta del garaje (con llave) */
const gd=new THREE.Group();gd.position.set(40,0,19.85);G.add(gd);s8cBox(gd,2.8,2.9,.12,s8cMat('#7a5236'),0,1.45,0);s8cBox(gd,.12,.12,.1,s8cMat('#ffd23f',{metalness:.8}),1,1.2,-.1);const lockL=s8cSph(gd,.08,new THREE.MeshBasicMaterial({color:'#ff2020'}),1,1.5,-.1);s8cKeyM={door:gd,lockL};
/* garaje: la guarida de Kiko */
const gar=new THREE.Group();G.add(gar);s8cGar=gar;
s8cBox(gar,.08,3.6,11,s8cMat('#9aa0a6',{metalness:.5,roughness:.5}),49.9,1.8,27);for(let i=0;i<8;i++)s8cBox(gar,.1,.04,11,s8cMat('#7a8086'),49.85,.4+i*.45,27);
// coche viejo
const car=new THREE.Group();car.position.set(35.5,0,30);car.rotation.y=.1;gar.add(car);s8cBox(car,4.2,.8,1.9,s8cMat('#7a1a1a',{metalness:.4,roughness:.4}),0,.65,0);s8cBox(car,2.3,.7,1.7,s8cMat('#6a1515',{metalness:.4,roughness:.4}),-.2,1.4,0);s8cBox(car,2.1,.55,1.72,s8cMat('#223',{metalness:.6,roughness:.2}),-.2,1.42,0);[[-1.4,1],[1.4,1],[-1.4,-1],[1.4,-1]].forEach(p=>{const w=s8cCyl(car,.38,.38,.28,s8cMat('#151515'),p[0],.38,p[1]*.95,16);w.rotation.x=Math.PI/2});
// repisas
for(let i=0;i<3;i++){const sx=31+i*2.4;s8cBox(gar,2,.06,.6,s8cMat('#6a5038'),sx,1.2,33.4);s8cBox(gar,2,.06,.6,s8cMat('#6a5038'),sx,2.1,33.4);for(let j=0;j<4;j++)s8cBox(gar,.35,.4,.35,s8cMat(['#a07040','#506070','#a03030','#c0a040'][j]),sx-.7+j*.45,1.45,33.4)}
// la consola de Kiko: pantallas con los monstruos
const cons=new THREE.Group();cons.position.set(44,0,32.6);gar.add(cons);s8cBox(cons,4.4,.95,1.1,s8cMat('#2a2d33',{metalness:.5}),0,.48,0);s8cBox(cons,4.5,.06,1.15,s8cMat('#1a1c20'),0,.98,0);
const scrs=[];['MANIKIS','PIÑATÓN','EL ORIGINAL','EL MINERO','ARAÑAMONO','ÁNGEL'].forEach((n,i)=>{const t=s8cTex(128,80,(x,w,h)=>{x.fillStyle='#051a08';x.fillRect(0,0,w,h);x.strokeStyle='#30ff60';x.lineWidth=2;x.strokeRect(3,3,w-6,h-6);x.fillStyle='#30ff60';x.font='bold 13px monospace';x.textAlign='center';x.fillText(n,w/2,18);x.fillText('CONTROLADO ✓',w/2,70);x.beginPath();x.arc(w/2,42,13,0,6.3);x.stroke();x.fillRect(w/2-6,38,4,4);x.fillRect(w/2+2,38,4,4)});
const s=new THREE.Mesh(new THREE.PlaneGeometry(1.25,.8),new THREE.MeshBasicMaterial({map:t,color:'#ffffff'}));s.position.set(-1.4+(i%3)*1.4,1.55+(i<3?.9:0),-.3);s.rotation.y=Math.PI;cons.add(s);s8cBox(cons,1.35,.9,.08,s8cMat('#111'),s.position.x,s.position.y,-.24);scrs.push(s)});
const remote=new THREE.Group();remote.position.set(0,1.05,.1);cons.add(remote);s8cBox(remote,.5,.12,.32,s8cMat('#ff7eb6'),0,0,0);s8cCyl(remote,.015,.015,.5,s8cMat('#999',{metalness:.8}),.18,.3,0,6);s8cSph(remote,.04,new THREE.MeshBasicMaterial({color:'#ff2040'}),.18,.56,0);[-.1,0,.1].forEach((x,i)=>s8cCyl(remote,.035,.035,.04,s8cMat(['#3ad1ff','#ffd23f','#7cff6b'][i]),x-.05,.08,0,8));
s8cCons={g:cons,scrs,remote,x:TX12+44,z:31.6};
// póster de Kiko
const pk=s8cTex(96,128,(x,w,h)=>{x.fillStyle='#ffe0ef';x.fillRect(0,0,w,h);x.fillStyle='#ff7eb6';x.beginPath();x.arc(48,58,30,0,6.3);x.fill();x.fillStyle='#c6c9cf';x.beginPath();x.arc(48,66,18,0,6.3);x.fill();x.fillStyle='#111';x.fillRect(38,56,6,6);x.fillRect(52,56,6,6);x.font='bold 14px sans-serif';x.textAlign='center';x.fillText('KIKO',48,112);x.font='9px sans-serif';x.fillText('EL REY DE LOS MONSTRUOS',48,124)});
s8cBox(gar,1.2,1.6,.04,s8cMat('#fff',{map:pk}),36,2.2,33.85);
sc.add(G);sc.add(s8cPropsG);return{G,bulbs,scr}}
/* ---------- luces ---------- */
function s8cSetLights(mode){s8cLights.forEach(L=>{L.visible=false});const S=s8cG.userData;
if(mode==='party'){S.L1.visible=S.L2.visible=S.L3.visible=true;S.bulbs.forEach(b=>b.visible=true)}
else{S.bulbs.forEach(b=>b.visible=false)}
if(mode==='garage'){S.LG.visible=true;S.LR.visible=true}}
/* ---------- NPCs ---------- */
function s8cMkNpc(col,x,z,nm,yaw){const c=mkChar(col,TX12+x,z,'mk');chars=chars.filter(q=>q!==c);c.x=c.lx=TX12+x;c.z=c.lz=z;c.yaw=c.tyaw=yaw||0;c.mode='none';c.nm=nm;try{pose(c,.016)}catch(e){}return c}
function s8cKikoHat(c){try{const h=new THREE.Group();const cone=new THREE.Mesh(new THREE.ConeGeometry(.16,.42,16),s8cMat('#ffd23f'));cone.position.y=.21;h.add(cone);for(let i=0;i<3;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(.13-i*.04,.018,6,16),s8cMat(['#3ad1ff','#ff4fa0','#7cff6b'][i]));r.rotation.x=Math.PI/2;r.position.y=.08+i*.12;h.add(r)}const pp=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),s8cMat('#ff4fa0'));pp.position.y=.44;h.add(pp);h.position.set(-.05,.4,.06);h.rotation.x=.12;c.hdG.add(h);return h}catch(e){return null}}
function s8cKikoPin(c){try{const P=new THREE.Group();['#e40303','#ff8c00','#ffed00','#008026','#004dff','#750787'].forEach((h,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.02,.022,.15),new THREE.MeshStandardMaterial({color:h,roughness:.6}));m.position.y=.055-i*.022;P.add(m)});P.position.set(.4,.36,-.2);P.rotation.y=-.35;c.body.add(P)}catch(e){}}
function s8cNear(c,r){return c&&c.g.visible&&Math.hypot(c.x-me.x,c.z-me.z)<(r||2.4)}
/* ---------- textos ---------- */
async function s8cLines(L,d){for(const t of L){if(skipReq)break;CAP.textContent=t;await sleepS(d||3.1);if(over)return false}CAP.textContent='';return!over}
function s8cSay(t,d){CAP.className='';toast(t,d||3)}
/* ---------- golpes ---------- */
function s8cPunch(){if(!s8c||!s8cGo||!me)return 0;let hit=0;
if(s8cPh===4&&s8cConsHP>0&&Math.hypot(me.x-s8cCons.x,me.z-s8cCons.z)<2.8){s8cConsHP--;hit++;shake=.5;tone(900,200,.25,'square',.06);noise(.25,.3,3000);const sc2=s8cCons.scrs[(Math.random()*s8cCons.scrs.length)|0];sc2.material.color.set('#ff4040');for(let i=0;i<10;i++)s8cSpark(s8cCons.x+(Math.random()-.5)*2,1.6+Math.random(),s8cCons.z,'#ffe060');
if(s8cConsHP>0)toast('💥 ¡Le diste a la consola! Faltan '+s8cConsHP+' golpes',1.4);else{s8cCons.scrs.forEach(s=>s.material.color.set('#200000'));s8cCons.remote.visible=false;s8cPh=5}}
if(s8cPh===6)s8cMinis.forEach(m=>{if(!m.dead&&Math.hypot(m.x-me.x,m.z-me.z)<2.2){m.dead=true;hit++;m.g.visible=false;crash();shake=.5;for(let k=0;k<30;k++)s8cSpark(m.x+(Math.random()-.5),.6+Math.random(),m.z+(Math.random()-.5),['#ff4fa0','#ffd23f','#3ad1ff','#7cff6b','#b36bff'][k%5]);toast('🎉 ¡Rompiste una mini piñata! Quedan '+s8cMinis.filter(q=>!q.dead).length,1.2)}});
const K=s8cKiko;if(s8cPh===6&&K&&!K.down&&Math.hypot(K.c.x-me.x,K.c.z-me.z)<2.5){if(s8cMinisAlive()){toast('🛡 ¡Primero rompe las mini piñatas!',1);return hit}hit++;const dmg=Math.round(9*(typeof vrPow!=='undefined'?vrPow:1));K.hp-=dmg;K.stun=T+.4;K.st='walk';const dx=K.c.x-me.x,dz=K.c.z-me.z,l=Math.hypot(dx,dz)||1;s8cMoveC(K.c,dx/l*1.3,dz/l*1.3,4);blood(K.c.x,1.3,K.c.z,7,'#070707',.07,1.3);thud();shake=.45;
if(Math.random()<.5)handBlood(1,'#050505');
const said=K.said||(K.said={});[[75,'🐒💗 Kiko: «¡Eso no me dolió! …bueno, sí, poquito.»'],[25,'🐒💗 Kiko: «¿Cómo le ganaste a Nico… al Rayo… al Doctor?… Ya entendí… nunca tuve oportunidad.»']].forEach(([h,t])=>{if(K.hp<=h&&!said[h]){said[h]=1;s8cSay(t,3.4)}});
if(K.hp<=0){K.hp=0;K.down=true;K.c.walking=false;K.st='down';s7cStop();tone(200,60,1,'sawtooth',.06);obj('💀 Kiko ya no puede más… acércate y REMÁTALO');s8cSay('🐒💗 Kiko: «No… no… era MI fiesta…»',3)}}
return hit}
function s8cSpark(x,y,z,col){const m=new THREE.Mesh(new THREE.SphereGeometry(.04,5,4),new THREE.MeshBasicMaterial({color:col}));m.position.set(x,y,z);sc.add(m);const a=Math.random()*6.283;s8cFx.push({m,vx:Math.cos(a)*3,vy:2+Math.random()*3,vz:Math.sin(a)*3,t:T+1.2,g:1})}
function s8cMoveC(c,dx,dz,lim){const s=Math.min(1,lim/Math.max(.001,Math.hypot(dx,dz)));dx*=s;dz*=s;if(s8cOK(c.x+dx,c.z))c.x+=dx;if(s8cOK(c.x,c.z+dz))c.z+=dz}
/* ---------- acción ---------- */
function s8cActLabel(){if(!me)return'';if(s8cPh===0){const n=s8cNpc.find(c=>!s8cTalked[c.nm]&&s8cNear(c,2.6));if(n)return'💬 Hablar con '+n.nm}
if(s8cPh===1&&Math.hypot(me.x-s8cCake.x,me.z-s8cCake.z)<2.8)return'🎂 Cantar las mañanitas';
if(s8cPh<=1&&s8cDes&&Math.hypot(me.x-s8cDes.x,me.z-s8cDes.z)<2.4&&s8cSlices.some(p=>!p.fly&&!p.held&&!p.used))return'🍰 Aventarle pastel a Kiko';
if(s8cPh===3&&!s8cKey&&s8cDiary&&Math.hypot(me.x-s8cDiary.x,me.z-s8cDiary.z)<2.2)return'📖 Leer el diario de Kiko';
if(s8cPh===6&&s8cKiko&&s8cKiko.down&&!s8cFin&&Math.hypot(me.x-s8cKiko.c.x,me.z-s8cKiko.c.z)<2.6)return'💀 REMATAR';return''}
function s8cAct(){const lb=s8cActLabel();if(!lb)return;
if(lb.startsWith('🍰')){s8cThrowSlice();return}
if(s8cPh===0){const n=s8cNpc.find(c=>!s8cTalked[c.nm]&&s8cNear(c,2.6));if(!n)return;s8cTalked[n.nm]=1;n.yaw=n.tyaw=Math.atan2(-(me.z-n.z),me.x-n.x);tone(700,900,.1,'sine',.04);s8cSay(n.line,4.2);const k=Object.keys(s8cTalked).length;
if(k>=s8cNpc.length){s8cPh=1;setTimeout(()=>{if(s8c&&s8cPh===1)obj('🎂 Ve a la mesa del pastel y cántale las mañanitas a Kiko')},3000)}else obj('🎁 Saluda a todos en la fiesta ('+k+'/'+s8cNpc.length+')');return}
if(s8cPh===1){s8cPh=2;return}
if(s8cPh===3&&!s8cKey){s8cReadDiary();return}
if(s8cPh===6&&s8cKiko&&s8cKiko.down&&!s8cFin){s8cFin={t0:T,step:0};s8cGo=false;return}}
async function s8cReadDiary(){if(s8cDiary.busy)return;s8cDiary.busy=true;s8cGo=false;const M=s8cMon;M.walking=false;tone(500,700,.2,'sine',.04);
cineCam=dt=>{handsG.visible=true;V1.set(s8cDiary.x-.9,1.7,s8cDiary.z-.6);cam.position.lerp(V1,Math.min(1,dt*3));cam.lookAt(s8cDiary.x,.9,s8cDiary.z)};skipOn();
await s8cLines(['📖 «Día 1: Encontré algo en el laboratorio del Dr. Mandril… un CONTROL. Tiene muchos botones.»','📖 «Día 12: Apreté el botón rosa… y un Maniki me OBEDECIÓ.»','📖 «Día 30: Ya nadie me va a dejar solo. Los monstruos hacen lo que yo digo.»','📖 «Día 35: Hoy vi al mono que le ganó a Nico, al Rayo y al Doctor. Es el más valiente de todos… 💗 Creo que me gusta.»','📖 (Al lado había un dibujito de tu mono… rodeado de corazones.)','📖 «Día 41: Mañana es mi cumpleaños. Voy a invitar al que le ganó a todos… y él va a ser mi REGALO.»','🔑 Entre las hojas había una LLAVE… la llave del garaje.'],3.3);skipOff();if(over)return;
s8cKey=true;s8cDiary.halo.visible=false;if(s8cKeyM){s8cKeyM.lockL.material.color.set('#30ff60');s8cKeyM.door.visible=false}tone(1200,1800,.3,'sine',.06);cineCam=null;
M.x=TX12+21;M.z=0;M.stun=T+2.2;M.spd=4.4;s8cSay('📻 Kiko: «…¿Leíste mi diario? …No importa. Ven al garaje. Te estoy ESPERANDO.»',3.6);obj('🔑 ¡Tienes la llave! Corre al GARAJE (pasando la cocina)');s8cGo=true}
function s8cThrowSlice(){const P=s8cSlices.find(p=>!p.fly&&!p.held&&!p.used);const K=s8cKiko&&s8cKiko.c;if(!P||!K)return;P.used=true;
 P.m.position.set(me.x,1.4,me.z);const dx=K.x-me.x,dz=K.z-me.z,d=Math.hypot(dx,dz)||1,t=Math.max(.35,d/11);P.vx=dx/t;P.vz=dz/t;P.vy=(1.75-1.4)/t+4.9*t;P.fly=true;P.hit=false;P.flyT=T;try{tone(500,300,.15,'sine',.05)}catch(e){}}
function s8cCakeHit(P){const K=s8cKiko&&s8cKiko.c;if(!K)return;try{localStorage.setItem('mm_pastelazo','1')}catch(e){}P.hit=true;P.used=true;P.fly=false;P.m.visible=false;s8cCakeHits++;s8cSplat(K.x,K.z);for(let i=0;i<14;i++)s8cSpark(K.x,1.7,K.z,i%2?'#ff8fc0':'#fff4f8');try{noise(.15,.3,1200);tone(220,120,.2,'sine',.05)}catch(e){}
 // betún en la cara de Kiko
 try{if(!s8cFace){s8cFace=new THREE.Group();K.hdG.add(s8cFace)}for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(.06+Math.random()*.05,8,6),s8cMat(i%2?'#ff8fc0':'#fff4f8',{roughness:.3}));b.position.set(.3+Math.random()*.08,(Math.random()-.4)*.3,(Math.random()-.5)*.35);b.scale.set(.5,1,1);s8cFace.add(b)}}catch(e){}
 K.yaw=K.tyaw=Math.atan2(-(me.z-K.z),me.x-K.x);
 const L=['🐒💗 Kiko: «¡OYE! …jaja… muy chistoso.» (Se limpió la cara… pero no dejó de mirarte.)','🐒 Coco: «¡JAJAJA! ¡Le diste en la cara!» · 🐒💗 Kiko: «…»','🐒💗 Kiko: «¡YA BASTA! …Disfruta la fiesta mientras puedas.»','🐒💗 Kiko: «Sigue así… de todos modos hoy es TU último pastel.»','🐒💗 Kiko ya no dijo nada. Solo sonrió… raro.'];s8cSay(L[Math.min(L.length-1,s8cCakeHits-1)],4);}
/* ---------- update ---------- */
function s8cUpd(dt){if(!s8c||!me||!s8cG)return;const dark=s8cPh>=2&&s8cPh!==4&&s8cPh<9&&!s8cG.userData.garOn;
sc.fog.color.set(dark?'#06050a':'#2a1a2a');sc.background.set(dark?'#040306':'#1a1020');sc.fog.near=dark?5:14;sc.fog.far=dark?26:60;amb.intensity=dark?.13:.5;try{moon.visible=false}catch(e){}pov=true;
const S=s8cG.userData;if(S.LP){S.LP.position.set(me.x+Math.cos(pyaw)*.6,2.1,me.z-Math.sin(pyaw)*.6);S.LP.visible=dark}
if(s8cPh<2)S.bulbs.forEach((b,i)=>b.material.color.setHSL(((i*.13+T*.15)%1),.9,.6));
if(s8cCake)s8cCake.flames.forEach((f,i)=>{f.scale.y=1+Math.sin(T*18+i)*.2;f.scale.x=1+Math.sin(T*23+i)*.1});
if(s8cEmerg)s8cEmerg.material.color.set(s8cPh>=2&&Math.sin(T*5)>0?'#ff1010':'#300000');if(S.LE)S.LE.intensity=s8cPh>=2?(Math.sin(T*5)>0?1.1:.15):0;
// efectos
for(let i=s8cFx.length-1;i>=0;i--){const f=s8cFx[i];if(T>f.t){sc.remove(f.m);s8cFx.splice(i,1);continue}if(f.g){f.vy-=9.8*dt;f.m.position.x+=f.vx*dt;f.m.position.y=Math.max(.05,f.m.position.y+f.vy*dt);f.m.position.z+=f.vz*dt;if(f.m.position.y<=.05){f.vx*=.8;f.vz*=.8}}
if(f.proj){f.m.position.x+=f.vx*dt;f.m.position.z+=f.vz*dt;f.m.rotation.y+=dt*6;if(!s8cOK(f.m.position.x,f.m.position.z)){sc.remove(f.m);s8cFx.splice(i,1);s8cSplat(f.m.position.x,f.m.position.z);continue}
if(Math.hypot(f.m.position.x-me.x,f.m.position.z-me.z)<.9&&!cineCam){sc.remove(f.m);s8cFx.splice(i,1);s8cSplat(me.x,me.z);if(typeof dodgeT!=='undefined'&&T<dodgeT){toast('💨 ¡Lo esquivaste!',.8)}else if(!blk8()&&inv<=0){ch5Hurt('Kiko te dio un pastelazo… y ganó.');flash=.3;toast('🎂 ¡PASTELAZO!',1)}continue}}}
if(!(typeof vrOn!=='undefined'&&vrOn))try{vrPropsUpd(dt)}catch(e){}
if(s8cPh<2&&s8cKiko)s8cSlices.forEach(P=>{if(P.fly&&!P.hit&&Math.hypot(P.m.position.x-s8cKiko.c.x,P.m.position.z-s8cKiko.c.z)<.7&&P.m.position.y>.8)s8cCakeHit(P)});
// NPCs en la fiesta
s8cNpc.forEach(c=>{if(!c.g.visible||(s8cKiko&&c===s8cKiko.c&&s8cPh>=2))return;c.walking=false;const ty=c.tyaw;c.yaw+=(ty-c.yaw)*Math.min(1,dt*4);try{pose(c,dt)}catch(e){}});
if(s8cKiko&&s8cKiko.c.g.visible&&!s8cFin&&s8cPh>=2&&s8cPh!==6){const c=s8cKiko.c;c.walking=false;try{pose(c,dt)}catch(e){}}
// monstruo
const M=s8cMon;if(M&&M.g.visible){if(M.hang){M.g.position.set(M.x,M.fy,M.z);M.g.rotation.y=M.yaw+Math.sin(T*.8)*.3;M.g.rotation.z=Math.sin(T*1.1)*.06;M.legs.forEach(L=>{L.up.rotation.z=1.2;L.kn.rotation.z=-2.2});M.arms.forEach(A=>A.segs.forEach(s=>s.rotation.z=.4))}
else if(M.dead){M.g.position.set(M.x,M.fy,M.z);}
else{if(s8cGo&&!cineCam&&(s8cPh===3||s8cPh===4)&&!over)s8cMonAI(M,dt);else M.walking=false;s8cMonPose(M,dt)}}
if(s8cFin){s8cFinUpd(dt);return}
if(!s8cGo||cineCam||over)return;
// HUD de radio de Kiko
if(s8cPh===3){const r=s8cRoomOf(me.x,me.z);if(r===2&&!s8cWarnT&&!s8cKey){s8cWarnT=1;s8cSay('📻 Kiko: «¡No, no! ¡Aquí no! ¡Corre al GARAJE, al fondo del pasillo de atrás!»',3.6);obj('🚪 ¡Llega al garaje! (al fondo de la cocina)');M.spd=4.2}
if(!s8cKey&&Math.hypot(me.x-TX12-40,me.z-19)<1.8&&T>s8cLockT){s8cLockT=T+8;tone(200,150,.2,'square',.05);s8cSay('🔒 Cerrado con llave… 📻 Kiko: «¡Ay, la llave! La dejé en MI CUARTO… la puerta rosa del primer pasillo.»',4);obj('🔑 Busca la llave en el cuarto de Kiko (puerta del primer pasillo)')}
if(r===4&&s8cKey){s8cPh=35}}
if(s8cPh===6)s8cKikoAI(dt)}
function s8cMonAI(M,dt){const pr=s8cRoomOf(me.x,me.z),mr=s8cRoomOf(M.x,M.z);let tx=me.x,tz=me.z;
if(pr>=0&&mr>=0&&pr!==mr){const prev=[-1,-1,-1,-1,-1,-1];const q=[mr];prev[mr]=mr;while(q.length){const a=q.shift();S8C_ADJ[a].forEach(b=>{if(prev[b]<0){prev[b]=a;q.push(b)}})}let n=pr;while(prev[n]!==mr&&prev[n]>=0&&n!==mr)n=prev[n];const key=Math.min(mr,n)+'-'+Math.max(mr,n),D=S8C_DOOR[key];if(D){tx=TX12+D[0];tz=D[1];if(Math.hypot(M.x-tx,M.z-tz)<.9){const r=S8C_ROOM[n];const cx=TX12+(r[0]+r[1])/2,cz=(r[2]+r[3])/2;const dx=cx-tx,dz=cz-tz,l=Math.hypot(dx,dz)||1;tx+=dx/l*2;tz+=dz/l*2}}}
const dx=tx-M.x,dz=tz-M.z,d=Math.hypot(dx,dz);const pd=Math.hypot(me.x-M.x,me.z-M.z);M.reach=pd<3;
if(T<M.stun){M.walking=false;return}
if(pd<1.5&&inv<=0){if(typeof dodgeT!=='undefined'&&T<dodgeT)return;if(blk8()){M.stun=T+1.3;toast('🛡 ¡Bloqueaste al Piñatón!',1);return}ch5Hurt('El Piñatón te atrapó… y te llenó de confeti.');M.stun=T+1.6;for(let i=0;i<20;i++)s8cSpark(me.x,1.5,me.z,['#ff4fa0','#ffd23f','#3ad1ff','#7cff6b'][i%4]);return}
if(d>.2){const sp=(M.spd||3.9)*dt;const mx=dx/d*sp,mz=dz/d*sp;const ox=M.x,oz=M.z;if(s8cMonOK(M.x+mx,M.z))M.x+=mx;if(s8cMonOK(M.x,M.z+mz))M.z+=mz;M.walking=Math.hypot(M.x-ox,M.z-oz)>.001;const ty=Math.atan2(-dz,dx);let dy=ty-M.yaw;while(dy>Math.PI)dy-=6.283;while(dy<-Math.PI)dy+=6.283;M.yaw+=dy*Math.min(1,dt*6)}}
function s8cMonOK(x,z){const lx=x-TX12,m=.15;for(const r of S8C_R)if(lx>r[0]+m&&lx<r[1]-m&&z>r[2]+m&&z<r[3]-m)return true;return false}
function s8cSplat(x,z){for(let i=0;i<8;i++)s8cSpark(x,1.2,z,i%2?'#ff8fc0':'#fff4f8')}
function s8cMinisUpd(dt){for(let i=s8cMinis.length-1;i>=0;i--){const m=s8cMinis[i];if(m.dead){continue}const dx=me.x-m.x,dz=me.z-m.z,d=Math.hypot(dx,dz);
if(T>m.stun&&d>.6){const sp=3.5*dt;const ox=m.x,oz=m.z;if(s8cMonOK(m.x+dx/d*sp,m.z))m.x+=dx/d*sp;if(s8cMonOK(m.x,m.z+dz/d*sp))m.z+=dz/d*sp;m.walking=Math.hypot(m.x-ox,m.z-oz)>.001;m.yaw=Math.atan2(-dz,dx)}else m.walking=false;
if(d<1.1&&T>m.stun&&inv<=0){m.stun=T+1.2;if(typeof dodgeT!=='undefined'&&T<dodgeT){}else if(blk8()){}else ch5Hurt('Una mini piñata te mordió.')}s8cMonPose(m,dt)}}
function s8cMinisAlive(){return s8cMinis.some(m=>!m.dead)}
function s8cKikoAI(dt){const K=s8cKiko,c=K.c;s8cMinisUpd(dt);if(!K.called&&K.hp<=50){K.called=true;[[32,22],[48,22],[32,32.5],[48,32.5]].forEach(p=>{const m=mkPinaton();m.g.scale.setScalar(.36);sc.add(m.g);m.x=TX12+p[0];m.z=p[1];m.yaw=0;m.stun=T+1.5;m.dead=false;s8cMinis.push(m);for(let k=0;k<12;k++)s8cSpark(m.x,1,m.z,['#ff4fa0','#ffd23f','#3ad1ff'][k%3])});s8cSay('🐒💗 Kiko: «¡MINI PIÑATAS! ¡Protéjanme!» 🎉 Rompe las 4 para poder pegarle',3.6);obj('🎉 ¡Rompe las 4 mini piñatas! Kiko se esconde detrás de ellas');tone(300,900,.5,'square',.05)}
if(K.called&&!K.freed&&!s8cMinisAlive()){K.freed=true;s8cSay('🐒💗 Kiko: «¡NO! ¡Mis piñatitas!»',2.4);obj('👊 ¡Pelea contra Kiko! 🛡 bloquea sus golpes y sus pastelazos')}
if(K.down){c.walking=false;try{pose(c,dt)}catch(e){}return}
const dx=me.x-c.x,dz=me.z-c.z,d=Math.hypot(dx,dz);const ty=Math.atan2(-dz,dx);c.yaw=c.tyaw=ty;
if(T<K.stun){c.walking=false;try{pose(c,dt)}catch(e){}return}
if(K.st==='wind'){c.walking=false;c.arms&&c.arms.forEach&&0;if(T>K.windE){K.st='walk';K.atkCd=T+1.6;if(d<2.4){if(typeof dodgeT!=='undefined'&&T<dodgeT)toast('💨 ¡Esquivaste el golpe de Kiko!',1);else if(blk8()){K.stun=T+1.4;s8cSay('🐒💗 Kiko: «¡Auch, mi mano!»',1.6)}else if(inv<=0){ch5Hurt('Kiko te ganó… nadie lo puede creer.');shake=.8}}else toast('😅 Kiko golpeó el aire',1)}try{pose(c,dt)}catch(e){}return}
if(s8cMinisAlive()){if(d<6){s8cMoveC(c,-dx/d*2.6*dt,-dz/d*2.6*dt,1);c.walking=true}if(T>K.throwT){K.throwT=T+2.2;const m=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.14,12),s8cMat('#ff8fc0'));m.add(b);m.position.set(c.x,1.3,c.z);sc.add(m);s8cFx.push({m,vx:dx/d*8,vz:dz/d*8,t:T+3,proj:1})}try{pose(c,dt)}catch(e){}return}
if(d<1.9&&T>K.atkCd){K.st='wind';K.windE=T+.75;toast('⚠ ¡Kiko va a golpear! 🛡 Bloquea o 💨 esquiva',1);tone(500,700,.15,'square',.04)}
else if(d>4.5&&T>K.throwT){K.throwT=T+2.6;const m=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.18,.18,.14,12),s8cMat('#ff8fc0'));m.add(b);const t2=new THREE.Mesh(new THREE.SphereGeometry(.05,6,5),s8cMat('#e02030'));t2.position.y=.1;m.add(t2);m.position.set(c.x,1.3,c.z);sc.add(m);s8cFx.push({m,vx:dx/d*8,vz:dz/d*8,t:T+3,proj:1});toast('🎂 ¡Kiko te avienta pastel!',.9)}
if(d>1.5){s8cMoveC(c,dx/d*3.1*dt,dz/d*3.1*dt,1);c.walking=true}else c.walking=false;try{pose(c,dt)}catch(e){}}
/* ---------- el remate ---------- */
function s8cFinUpd(dt){const F=s8cFin,K=s8cKiko,c=K.c,t=T-F.t0;const fx=Math.cos(pyaw),fz=-Math.sin(pyaw);
const bx=me.x+fx*1.15,bz=me.z+fz*1.15;
cineCam=d2=>{handsG.visible=true;V1.set(me.x-fx*.3+fz*.9,1.9,me.z-fz*.3-fx*.9);cam.position.lerp(V1,Math.min(1,d2*3));cam.lookAt(bx,1,bz)};
const slams=[.55,1.35,2.15];let y=0,tilt=0;
for(let i=0;i<3;i++){const s0=slams[i]-.55;if(t>=s0&&t<slams[i]){const a=(t-s0)/.55;y=Math.sin(a*Math.PI*.5)*1.1;tilt=-.4*a}else if(t>=slams[i]&&t<slams[i]+.25){y=0;tilt=1.25}}
if(t<2.6){c.dead=false;c.fallT=0;c.g.position.set(bx,y,bz);c.g.rotation.y=Math.atan2(-(me.z-bz),me.x-bx);c.g.rotation.z=tilt;c.g.rotation.x=0}
slams.forEach((s,i)=>{if(t>=s&&F.step===i){F.step=i+1;crash();shake=1.3+i*.3;flash=.35+i*.1;splat();blood(bx,.5,bz,40+i*15,'#070707',.12,2.2);blackStain(bx+(Math.random()-.5)*.6,bz+(Math.random()-.5)*.6,.5+i*.25);bodyBlood(c,3,'#050505');handBlood(3,'#050505');noise(.3,.4,300);
CAP.className='furia';CAP.textContent=['¡PUM!','¡PUM!!','¡¡PUUUM!!'][i];setTimeout(()=>{if(CAP.textContent.startsWith('¡'))CAP.textContent='';CAP.className=''},500)}});
if(t>=2.6&&t<4.2){c.g.position.set(bx,.15+Math.max(0,Math.sin((t-2.6)*12))*.05,bz);c.g.rotation.z=0;c.g.rotation.x=0;cineCam=d2=>{handsG.visible=true;V1.set(me.x-fx*.2,1.75,me.z-fz*.2);cam.position.lerp(V1,Math.min(1,d2*4));cam.lookAt(bx,1.55,bz)};if(F.step===3){F.step=4;s8cSay('✋ Lo agarraste de la cabeza…',1.5)}}
[3.1,3.6].forEach((s2,i)=>{if(t>=s2&&F.step===4+i){F.step=5+i;shake=.9+i*.4;tone(120-i*20,60,.3,'sawtooth',.07);noise(.2,.3,800);c.g.rotation.x=(i?-.25:.25);CAP.className='furia';CAP.textContent=i?'¡¡JALA!!':'¡JALA!'}});
if(t>=4.2&&F.step===6){F.step=7;fade=1;fadeT=1;crash();noise(.35,.6,2600);tone(90,30,.9,'sawtooth',.09);shake=2;CAP.className='furia';CAP.textContent='¡¡CRACK!!';
c.g.visible=false;blackStain(bx,bz,1.5);blackStain(bx+.5,bz+.3,.8);blood(bx,.4,bz,70,'#070707',.14,2.6);F.hx=bx;F.hz=bz;
const hat=s8cHat||s8cKikoHat({hdG:new THREE.Group()});if(s8cHat){c.hdG.remove(s8cHat)}if(hat){hat.position.set(bx+fz*.6,.05,bz-fx*.6);hat.rotation.set(0,0,1.45);sc.add(hat);s8cFx.push({m:hat,t:T+999});s8cHat=null;F.hat=hat}F.end=T}
if(F.step===7&&T-F.end>1.6){F.step=8;CAP.textContent='';CAP.className='';fadeT=0;fadeR=1/1.4;cineCam=d2=>{handsG.visible=false;const hx=F.hat?F.hat.position.x:F.hx,hz=F.hat?F.hat.position.z:F.hz;V1.set(hx-fx*1.6,1.3,hz-fz*1.6);cam.position.lerp(V1,Math.min(1,d2*2));cam.lookAt(hx,.1,hz)};F.end=T}
if(F.step===8&&T-F.end>1.8){F.step=9;s8cPh=9}}
/* ---------- limpiar ---------- */
function s8cClean(){s8c=false;s8cGo=false;try{s7cStop()}catch(e){}s8cHid.forEach(o=>o.visible=true);s8cHid=[];try{pov=s8cPov0}catch(e){}s8cFx.forEach(f=>{try{sc.remove(f.m)}catch(e){}});s8cFx=[];s8cNpc.forEach(c=>{try{sc.remove(c.g)}catch(e){}});s8cNpc=[];if(s8cKiko){try{sc.remove(s8cKiko.c.g)}catch(e){}s8cKiko=null}if(s8cMon){try{sc.remove(s8cMon.g)}catch(e){}s8cMon=null}s8cFin=null;s8cMinis.forEach(m=>{try{sc.remove(m.g)}catch(e){}});s8cMinis=[];if(s8cG)s8cG.visible=false;if(s8cPropsG)s8cPropsG.visible=false}
function s8cBpm(){return 64}
function s8cMus(s,t,d,I){if(typeof s7cSrc!=='undefined'&&s7cSrc)return;return s6dStop(s,t,d,I)}
/* ---------- el capítulo ---------- */
async function gameS8c(){clearAll();setRoom(3);lvl=3;flick=false;me=mkChar('#52b43a',TX12+2,0,'mk');me.mode='none';pyaw=0;ppitch=0;setLives();ch1On=false;ch2On=false;ch2b=false;ch2c=false;baseOn=false;mineOn=false;ch3On=true;islandOn=false;finalOn=false;
[monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monClassic].forEach(m=>{m.active=false;m.g.visible=false});tox.active=false;tox.g.visible=false;allies=[];trail=[];ch5Foes=[];lucho=null;if(doc){doc.hid=true;doc.g.visible=false}
chapPick=65;try{localStorage.setItem('mm_cap',65)}catch(e){}capBtn();s8c=true;s8cGo=false;s8cPh=0;s8cTalked={};s8cConsHP=3;s8cCakeHits=0;s8cSlices.forEach(p=>{p.used=false;p.m.visible=true});if(s8cFace){try{s8cFace.parent.remove(s8cFace)}catch(e){}s8cFace=null}s8cKey=false;s8cLockT=0;s8cMinis=[];if(s8cDiary){s8cDiary.busy=false;s8cDiary.halo.visible=true}if(s8cKeyM){s8cKeyM.door.visible=true;s8cKeyM.lockL.material.color.set('#ff2020')}s8cWarnT=0;s8cFin=null;crouch=false;ch5On=true;ch5Done=false;hasPistol=false;ammo=0;ch5Knock=-2;s8cPov0=pov;pov=true;try{setFov()}catch(e){}
CAP.textContent='Preparando la fiesta…';await sleep(.05);
if(!s8cG){const B=s8cBuild();s8cG=B.G;const S=s8cG.userData;S.bulbs=B.bulbs;
const mk=(c,i,dd,x,y,z)=>{const L=new THREE.PointLight(c,i,dd,1.6);L.position.set(x,y,z);s8cG.add(L);s8cLights.push(L);return L};
S.L1=mk('#ffd2a0',1.1,16,5,3.6,0);S.L2=mk('#ff9fd0',.9,14,14,3.6,-3);S.L3=mk('#a0d0ff',.7,14,14,3.6,4);S.LG=mk('#ff3050',1.2,22,40,3.8,27);S.LR=mk('#30ff60',.8,8,44,2,31);
S.LE=new THREE.PointLight('#ff2020',0,10,1.6);S.LE.position.set(40,3.2,13.5);s8cG.add(S.LE);
S.LP=new THREE.PointLight('#fff2d8',.85,9,1.8);S.LP.visible=false;sc.add(S.LP);s8cG.userData.LPin=1}
const S=s8cG.userData;S.garOn=false;s8cG.visible=true;if(s8cPropsG){s8cPropsG.visible=true;s8cProps.forEach(p=>{p.held=null;p.fly=false;p.hit=false;p.vx=p.vy=p.vz=0;p.m.position.set(...p.home);p.m.rotation.set(0,0,0);p.m.quaternion.set(0,0,0,1)})}S.LP.visible=false;s8cSetLights('party');if(s8cCons){s8cConsHP=3;s8cCons.remote.visible=true;s8cCons.scrs.forEach(s=>s.material.color.set('#ffffff'))}
if(s8cCake)s8cCake.flames.forEach(f=>f.visible=true);
s8cHid=[];sc.traverse(o=>{if((o.isPointLight||o.isSpotLight||o.isHemisphereLight)&&o.visible&&o!==S.LP){let p=o,mine=false;while(p){if(p===s8cG){mine=true;break}p=p.parent}if(!mine){o.visible=false;s8cHid.push(o)}}});
try{if(!s7cTr.grn||!s7cTr.rob)s7cLd=false;s7cLoadTr()}catch(e){}
// los invitados
s8cNpc=[s8cMkNpc('#d88a3a',4,-3,'Coco',Math.PI/2),s8cMkNpc('#3a8ad8',12,-5.5,'Tito',2.4),s8cMkNpc('#e0c030',14,3,'Memo',-2.6)];
s8cNpc[0].line='🐒 Coco: «¡Llegaste! Aquí por fin estamos a salvo… este refugio lo encontró Kiko.»';
s8cNpc[1].line='🐒 Tito: «Kiko nos salvó a todos. Siempre sabía por dónde venían los monstruos… qué suerte, ¿no?»';
s8cNpc[2].line='🐒 Memo: «¿Ya viste el pastel? Kiko lo hizo solito. Dice que hoy va a ser un día MUY especial.»';
const kc=s8cMkNpc('#ff7eb6',6.4,1.6,'Kiko',Math.PI);s8cKikoPin(kc);s8cHat=s8cKikoHat(kc);kc.line='🐒💗 Kiko: «¡Bienvenido a mi fiesta! Tú eres el famoso que le ganó a TODOS, ¿verdad?… Qué bueno que viniste. Hoy va a ser un día que NUNCA vas a olvidar.»';
s8cNpc.push(kc);s8cKiko={c:kc,hp:100,st:'walk',stun:0,atkCd:0,throwT:0,windE:0,down:false};
// la piñata colgando
s8cMon=mkPinaton();sc.add(s8cMon.g);s8cMon.x=TX12+10;s8cMon.z=0;s8cMon.fy=2.3;s8cMon.hang=true;s8cMon.g.scale.setScalar(.32);s8cMon.yaw=0;s8cMon.stun=0;s8cMon.spd=3.9;s8cMon.dead=false;
me.x=me.lx=TX12+2;me.z=me.lz=0;pyaw=0;
await fadeTo(1,.3);if(over)return;CAP.className='furia';CAP.textContent='🐒 TEMPORADA 8 · CAPÍTULO 3';await sleep(2.2);CAP.textContent='EL CUMPLEAÑOS DE KIKO';await sleep(2.4);CAP.className='';CAP.textContent='';
cineCam=dt=>{handsG.visible=false;V1.set(TX12+1.5,2.6,-5);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX12+8,1.6,1)};skipOn();await fadeTo(0,1.2);
if(!await s8cLines(['Coco te llevó a un refugio escondido: una casa con las ventanas tapadas.','Ahí vivían los monos que sobrevivieron… y hoy era un día especial.','🎉 Era el cumpleaños de KIKO.'])){skipOff();return}skipOff();cineCam=null;
s8cGo=true;obj('🎁 Saluda a todos en la fiesta (0/4)');
await until(()=>over||s8cPh===2);if(over)return;
/* las mañanitas */
s8cGo=false;const kk=s8cKiko.c;kk.x=TX12+6.3;kk.z=0;kk.yaw=kk.tyaw=Math.PI;s8cNpc.forEach((c,i)=>{if(c!==kk){c.x=TX12+4.2+i*.2;c.z=-1.6+i*1.6;c.yaw=c.tyaw=0}});me.x=TX12+3.2;me.z=0;pyaw=0;
cineCam=dt=>{handsG.visible=false;V1.set(TX12+3,1.9,-2.4);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(TX12+5.6,1.3,0)};skipOn();
if(!await s8cLines(['🎵 «Estas son las mañanitas que cantaba el rey David…»','🎵 «…hoy por ser día de tu santo, te las cantamos a ti.»','🐒💗 Kiko: «Gracias, amigos. Voy a pedir mi deseo…»','🐒💗 Kiko: «…deseo que esta noche… se acabe TODO.»'],2.8)){skipOff()}skipOff();
// se apagan las velas y la luz
s8cCake.flames.forEach(f=>f.visible=false);s8cSetLights('off');tone(90,40,1.2,'sawtooth',.08);noise(.5,.3,500);s8cPh=2;CAP.className='furia';CAP.textContent='…y se fue la luz.';await sleep(2.2);if(over)return;
// la piñata despierta
const M=s8cMon;crash();shake=1.4;M.hang=false;M.fy=0;M.x=TX12+10;M.z=0;M.yaw=Math.PI;
cineCam=dt=>{handsG.visible=false;V1.set(TX12+4,2.2,-2.6);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(M.x,1.8,M.z)};s8cG.userData.LE.intensity=1;
const g0=T;await until(()=>{const a=Math.min(1,(T-g0)/1.6);M.g.scale.setScalar(.32+a*.48);M.walking=false;return a>=1||over});if(over)return;try{growl()}catch(e){}
CAP.textContent='🎉 ¡LA PIÑATA SE ESTÁ MOVIENDO!';shake=1;await sleep(2);if(over)return;
s8cNpc.forEach(c=>{if(c.nm==='Tito'||c.nm==='Memo'||c.nm==='Kiko')c.g.visible=false});kk.g.visible=false;
CAP.className='';if(!await s8cLines(['😱 Se escucharon gritos en la oscuridad… Tito y Memo ya no estaban.','🐒 Coco: «¡Me escondo en el clóset! ¡CORRE!»','🐒 ¿Y Kiko? …también desapareció.'],2.6))return;
s8cNpc.forEach(c=>{if(c.nm==='Coco')c.g.visible=false});cineCam=null;M.x=TX12+12;M.z=-4;M.stun=T+2;
s8cSay('📻 Kiko (por el radio): «¡Estoy escondido en la COCINA! ¡Ven por el pasillo, rápido!»',3.8);obj('🏃 ¡Escapa del PIÑATÓN! Ve a la cocina (por el pasillo)');try{s7cPlay('grn')}catch(e){}
s8cPh=3;s8cGo=true;await until(()=>over||s8cPh===35);if(over)return;
/* la revelación en el garaje */
s8cGo=false;try{s7cStop()}catch(e){}s8cG.userData.garOn=true;s8cSetLights('garage');M.x=TX12+40;M.z=15;M.walking=false;
kk.g.visible=true;kk.x=TX12+44;kk.z=30.6;kk.yaw=kk.tyaw=Math.PI/2;kk.dead=false;me.x=TX12+40;me.z=22;pyaw=Math.PI/2;
cineCam=dt=>{handsG.visible=false;V1.set(TX12+40.5,2.2,23);cam.position.lerp(V1,Math.min(1,dt*1.5));cam.lookAt(TX12+44,1.5,31)};skipOn();
if(!await s8cLines(['Llegaste al garaje… y había luz. Y pantallas. Muchas pantallas.','En cada pantalla había un monstruo… y decía «CONTROLADO».','🐒💗 Kiko: «¿Sorprendido? Feliz cumpleaños… para MÍ.»','🐒💗 Kiko: «Yo encontré el control del Dr. Mandril. Yo mandé a los Manikis. Yo mandé al Piñatón. Yo mandé a TODOS.»','🐒💗 Kiko: «Todos le tenían miedo a los monstruos. Yo no. Yo los CONTROLO.»','🐒💗 Kiko: «Le ganaste a Nico, a Lucho, al Rayo y al Doctor… pero a MÍ no me vas a ganar.»'],3.3)){}
skipOff();cineCam=null;kk.g.visible=false;M.x=TX12+40;M.z=21.5;M.stun=T+1.2;M.spd=4.1;s8cPh=4;s8cGo=true;try{s7cPlay('grn')}catch(e){}
obj('👊 ¡Rompe la consola de Kiko (3 golpes) para apagar al Piñatón!');s8cSay('🐒💗 Kiko (desde la consola): «¡Piñatón, ATRÁPALO!»',3);
await until(()=>over||s8cPh===5);if(over)return;
/* el Piñatón se apaga */
s8cGo=false;try{s7cStop()}catch(e){}tone(600,60,1.6,'sawtooth',.07);M.walking=false;M.dead=true;
cineCam=dt=>{handsG.visible=false;V1.set(me.x,2.4,me.z);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(M.x,1.2,M.z)};
const d0=T;await until(()=>{const a=Math.min(1,(T-d0)/1.3);M.g.rotation.z=a*1.4;M.fy=-a*.6;M.g.position.y=M.fy;return a>=1||over});if(over)return;
crash();shake=1.2;for(let i=0;i<70;i++)s8cSpark(M.x+(Math.random()-.5)*2,1+Math.random()*2,M.z+(Math.random()-.5)*2,['#ff4fa0','#ffd23f','#3ad1ff','#7cff6b','#b36bff'][i%5]);CAP.textContent='🎉 ¡El Piñatón se rompió en mil pedazos de confeti!';M.g.visible=false;await sleep(2.4);if(over)return;
kk.g.visible=true;kk.x=TX12+44;kk.z=29;kk.yaw=kk.tyaw=Math.PI/2;cineCam=dt=>{handsG.visible=false;V1.set(me.x,1.9,me.z);cam.position.lerp(V1,Math.min(1,dt*2));cam.lookAt(kk.x,1.4,kk.z)};
if(!await s8cLines(['🐒💗 Kiko: «¡MI PIÑATÓN! ¡Era mi regalo de cumpleaños!»','🐒💗 Kiko: «Está bien… no necesito monstruos. YO MISMO te voy a ganar.»'],2.8))return;
cineCam=null;s8cPh=6;s8cGo=true;try{s7cPlay('rob')}catch(e){}obj('👊 ¡Pelea contra Kiko! 🛡 bloquea sus golpes y sus pastelazos');
await until(()=>over||s8cPh===9);if(over)return;
/* final */
if(!await s8cLines(['…','Le arrancaste la cabeza a Kiko. Solo quedó su gorrito de fiesta, tirado en el piso.'],3))return;
const co=s8cNpc.find(c=>c.nm==='Coco');if(co){co.g.visible=true;co.x=TX12+40;co.z=21.5;co.yaw=co.tyaw=Math.PI/2;try{pose(co,.016)}catch(e){}}
if(!await s8cLines(['🐒 Coco: «…Era él. Todo este tiempo, el que mandaba a los monstruos… era Kiko.»','🐒 Coco: «Espera… ¿por qué su sangre es NEGRA? …Igual que la de Nico.»','🐒 Coco: «Pero en la consola hay algo más… una señal. Alguien le estaba DANDO órdenes a Kiko.»'],3.2))return;
unlock('s8_3');await fadeTo(1,1);cineCam=null;s8cClean();await fadeTo(0,.3);
showMenu('🐒 TEMPORADA 8 · CAPÍTULO 3','EL CUMPLEAÑOS DE KIKO\nCoco te llevó a un refugio donde era el cumpleaños de Kiko.\nKiko sopló las velas, se fue la luz y la piñata cobró vida: el PIÑATÓN.\nKiko te guió por el radio hasta el garaje… donde descubriste que ÉL mandaba a todos los monstruos.\nLeíste su diario secreto, rompiste su consola, el Piñatón explotó en confeti, y Kiko creyó que podía ganarte con sus mini piñatas. No pudo: le arrancaste la cabeza… y su sangre era NEGRA, igual que la de Nico.\nPero alguien le estaba dando órdenes a Kiko…\nContinuará: Temporada 8 · Capítulo 4.','Jugar otra vez',null)}
