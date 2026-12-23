/* ---------- MULTIJUGADOR 2: cosméticos, mismos monstruos y seguir al amigo ---------- */
var mp2Ch=-1,mp2Ct=0,mp2FolT=0,mp2FolCh=-1,mp2FarT=0,mp2Host=null,mp2Tg=[],mp2Warn=0;
function mp2Cos(){const o={};try{COSL.forEach(([k,,it])=>{const v=cosSel&&cosSel[k];if(v&&it.some(q=>q[0]===v))o[k]=v})}catch(e){}return o}
function mp2CosOk(cs){const o={};if(!cs||typeof cs!=='object')return o;try{COSL.forEach(([k,,it])=>{const v=cs[k];if(typeof v==='string'&&it.some(q=>q[0]===v))o[k]=v})}catch(e){}return o}
// todos los que se mueven en el capítulo (monstruos y monos), en el orden en que se crearon
var mp2Reg=[];
['mkChar','mkMon','mkMon2','mkAngel','mkSpider'].forEach(n=>{try{const f=eval(n);if(typeof f!=='function'||f.__mp2)return;const w=function(){const o=f.apply(this,arguments);try{if(o&&o.g)mp2Reg.push(o)}catch(e){}return o};w.__mp2=1;eval(n+'=w')}catch(e){}});
function mp2Actors(){const L=[],seen=new Set();const peers=new Set(Object.values(mpPeers).map(P=>P.c).filter(Boolean));
const bos=new Set(mp2Bosses().map(q=>q[1]));const add=o=>{if(!o||!o.g||seen.has(o)||o===me||o.__noSync||peers.has(o)||bos.has(o))return;if(o.g.parent===null)return;if(me&&isFinite(o.x)&&Math.abs(o.x-me.x)>320)return;seen.add(o);L.push(o)};
try{[monClassic,monAxe,monGlitch,monSpider,monSnake,monShadow,monRayo,monAngel,monMako,monSkull,monManiki].forEach(m=>{if(m&&m.active)add(m)})}catch(e){}
for(let i=0;i<mp2Reg.length;i++){const o=mp2Reg[i];if(o.g.parent===null&&!o.active)continue;add(o)}
if(mp2Reg.length>3000)mp2Reg=mp2Reg.filter(o=>o.g&&o.g.parent!==null);
return L.slice(0,60)}
const MP2_BOSS=['mc8','G9','tit3','am5','gm10','gor8','kid4','lite3','rel5','s7tRel','mon2','pMon','body10','thL','gen3','surv'];
function mp2Bosses(){const L=[];MP2_BOSS.forEach(n=>{let o=null;try{o=eval(n)}catch(e){}if(o&&typeof o==='object'&&isFinite(o.x)&&isFinite(o.z)&&me&&Math.abs(o.x-me.x)<400&&Math.abs(o.z-me.z)<400)L.push([n,o])});return L}
function mp2Hp(o){for(const k of['hp','HP','life','vida'])if(typeof o[k]==='number')return k;return null}
function mp2PeerPos(){return mp2Same().filter(P=>isFinite(+P.st.gx)).map(P=>({x:+P.st.gx,z:+P.st.gz,u:P.st.u}))}
// cada monstruo lo controla el jugador más cercano (así persiguen a los dos)
function mp2Owns(a,pp){if(!pp.length)return true;const dm=Math.hypot(a.x-me.x,a.z-me.z);let dn=1e9;pp.forEach(q=>{dn=Math.min(dn,Math.hypot(a.x-q.x,a.z-q.z))});if(a.__own===undefined)a.__own=mp2Host===mpUid;if(dm<dn-3)a.__own=true;else if(dn<dm-3)a.__own=false;return a.__own}
function mp2Extra(){if(chapPick!==mp2Ch){mp2Ch=chapPick;mp2Ct=Date.now()}const o={cs:mp2Cos(),ct:mp2Ct};const vv=mp2VR();if(vv)o.vr=vv;
if(mpInGame()&&!s8b&&mp2Same().length){const pp=mp2PeerPos();const ms=[];mp2Actors().forEach((a,i)=>{if(!mp2Owns(a,pp))return;const g=a.g;ms.push([i,+g.position.x.toFixed(1),+g.position.y.toFixed(1),+g.position.z.toFixed(1),+g.rotation.y.toFixed(2),g.visible?1:0,+(a.x||0).toFixed(1),+(a.z||0).toFixed(1)])});o.ms=ms;
o.bd=mp2Dmg;o.bv=mp2HpNow();const B=mp2Bosses();if(B.length){if(mp2Host===mpUid)o.bs=B.map(([n,b])=>[n,+b.x.toFixed(2),+b.z.toFixed(2),+(b.yaw||0).toFixed(2),isFinite(b.y)?+b.y.toFixed(2):null])}}
return o}
// vida de los jefes: cada quien manda el daño que hizo; el otro se lo resta (no rompe las fases)
const MP2_HP=['fbHp','cHp','thHp','monHp','bossHp','lampHp','s5Hp','heliHp','creEvHp','kneeHp','armHp','glassHp'];
var mp2Dmg={},mp2Last={},mp2App={},mp2HpCh=-1;
function mp2Get(n){try{return eval(n)}catch(e){return undefined}}
function mp2Set(n,v){try{eval(n+'=v')}catch(e){}}
function mp2HpNow(){const o={};MP2_HP.forEach(n=>{const v=mp2Get(n);if(typeof v==='number')o[n]=+v.toFixed(2);else if(Array.isArray(v)&&v.every(x=>typeof x==='number'))o[n]=v.map(x=>+x.toFixed(2))});return o}
function mp2HpTrack(){if(mp2HpCh!==mp2Ct){mp2HpCh=mp2Ct;mp2Dmg={};mp2Last={};mp2App={}}
MP2_HP.forEach(n=>{const v=mp2Get(n),L=mp2Last[n];if(typeof v==='number'){if(typeof L==='number'&&v<L)mp2Dmg[n]=+((mp2Dmg[n]||0)+L-v).toFixed(2);mp2Last[n]=v}else if(Array.isArray(v)){if(!Array.isArray(mp2Dmg[n])||mp2Dmg[n].length!==v.length)mp2Dmg[n]=v.map(()=>0);if(Array.isArray(L)&&L.length===v.length)v.forEach((x,i)=>{if(x<L[i])mp2Dmg[n][i]=+(mp2Dmg[n][i]+L[i]-x).toFixed(2)});mp2Last[n]=v.slice()}})}
function mp2HpSync(S){mp2HpTrack();S.forEach(P=>{const bd=P.st.bd,bv=P.st.bv;if(!bd||typeof bd!=='object')return;const key=P.st.u+':'+P.st.ct;let A=mp2App[key];
if(!A){A=mp2App[key]={};for(const n in bd)A[n]=Array.isArray(bd[n])?bd[n].slice():bd[n];
 // si llegué tarde, empiezo con la vida que ya tenía el anfitrión
 if(P.st.u===mp2Host&&bv)MP2_HP.forEach(n=>{const v=mp2Get(n),h=bv[n];if(typeof v==='number'&&typeof h==='number'&&h<v){mp2Set(n,h);mp2Last[n]=h}else if(Array.isArray(v)&&Array.isArray(h)&&h.length===v.length){h.forEach((x,i)=>{if(typeof x==='number'&&x<v[i])v[i]=x});mp2Last[n]=v.slice()}});return}
for(const n in bd){const v=mp2Get(n),d=bd[n];if(typeof v==='number'&&typeof d==='number'){const dd=d-(A[n]||0);if(dd>0){const nv=v-dd;mp2Set(n,nv);mp2Last[n]=nv}A[n]=d}else if(Array.isArray(v)&&Array.isArray(d)&&d.length===v.length){const pa=Array.isArray(A[n])?A[n]:d.map(()=>0);d.forEach((x,i)=>{const dd=x-(pa[i]||0);if(dd>0)v[i]-=dd});mp2Last[n]=v.slice();A[n]=d.slice()}}})}
function mp2Same(){return Object.values(mpPeers).filter(P=>P.st&&P.st.ig&&P.st.ch===chapPick)}
function mp2Elect(){if(!mpInGame()||s8b){mp2Host=null;return}let h=mpUid,ht=mp2Ct;mp2Same().forEach(P=>{const t=+P.st.ct||Infinity;if(t<ht||(t===ht&&String(P.st.u)<String(h))){h=P.st.u;ht=t}});mp2Host=h}
function mp2Upd(dt){if(!mpRoom||!me)return;try{mp2VRShow()}catch(e){}
// cosméticos del amigo
Object.values(mpPeers).forEach(P=>{if(P.c&&P.st){const cs=mp2CosOk(P.st.cs);const k=JSON.stringify(cs);if(P.c.__csk!==k){P.c.__csk=k;P.c.cosR=cs;P.c.cosMine=false}}});
mp2Elect();const ig=mpInGame();
// mismos monstruos: cada quien aplica los que controla el otro
if(ig&&!s8b){const S=mp2Same();if(S.length){const L=mp2Actors();const pp=mp2PeerPos();const k=Math.min(1,dt*10);
S.forEach(P=>{const A=Array.isArray(P.st.ms)?P.st.ms:null;if(!A)return;A.forEach(q=>{const a=L[q[0]];if(!a||mp2Owns(a,pp))return;const g=a.g;if(!q[5]){g.visible=false;return}g.visible=true;const far=Math.hypot(a.x-q[6],a.z-q[7])>6;if(far)g.position.set(q[1],q[2],q[3]);else{g.position.x+=(q[1]-g.position.x)*k;g.position.y+=(q[2]-g.position.y)*k;g.position.z+=(q[3]-g.position.z)*k}let dy=q[4]-g.rotation.y;while(dy>Math.PI)dy-=2*Math.PI;while(dy<-Math.PI)dy+=2*Math.PI;g.rotation.y+=dy*k;a.x=a.lx=far?q[6]:a.x+(q[6]-a.x)*k;a.z=a.lz=far?q[7]:a.z+(q[7]-a.z)*k})});
// jefes: el anfitrión decide dónde están; la vida es la más baja de todos (si cualquiera le pega, cuenta)
mp2HpSync(S);const B=mp2Bosses();if(B.length){const BM={};B.forEach(([n,b])=>BM[n]=b);
if(mp2Host&&mp2Host!==mpUid){const HP=S.find(P=>P.st.u===mp2Host);const bs=HP&&Array.isArray(HP.st.bs)?HP.st.bs:null;if(bs)bs.forEach(q=>{const b=BM[q[0]];if(!b)return;const far=Math.hypot(b.x-q[1],b.z-q[2])>8;b.x=far?q[1]:b.x+(q[1]-b.x)*k;b.z=far?q[2]:b.z+(q[2]-b.z)*k;if('lx' in b)b.lx=b.x;if('lz' in b)b.lz=b.z;if(typeof b.yaw==='number'){let dy=q[3]-b.yaw;while(dy>Math.PI)dy-=2*Math.PI;while(dy<-Math.PI)dy+=2*Math.PI;b.yaw+=dy*k}if(q[4]!==null&&typeof b.y==='number')b.y+=(q[4]-b.y)*k})}}}}
// seguir al amigo a otro capítulo (5 segundos)
const busy=over||cineCam||(typeof driving!=='undefined'&&driving)||(typeof riding!=='undefined'&&riding);
const F=ig?Object.values(mpPeers).find(P=>P.st&&P.st.ig&&typeof P.st.ch==='number'&&P.st.ch!==chapPick&&(+P.st.ct||0)>mp2Ct+1500):null;
if(F&&!busy){if(mp2FolCh!==F.st.ch){mp2FolCh=F.st.ch;mp2FolT=T+5}const left=Math.ceil(mp2FolT-T);if(left>0){if(left!==mp2Warn){mp2Warn=left;toast('🌐 '+(F.nm||'Tu amigo')+' se fue a otro capítulo… te vas con él en '+left,1.1)}}else{mp2FolCh=-1;mp2Warn=0;try{chapPick=F.st.ch;capBtn()}catch(e){}try{startGame()}catch(e){}toast('🌐 ¡Te fuiste con '+(F.nm||'tu amigo')+'!',1.6)}}else{mp2FolCh=-1}
// teletransporte si está muy lejos (5 segundos), solo el que entró después
if(ig&&!s8b&&!busy&&mp2Host&&mp2Host!==mpUid){const H=Object.values(mpPeers).find(P=>P.st&&P.st.u===mp2Host&&P.st.ig&&P.st.ch===chapPick);if(H&&isFinite(+H.st.gx)){const d=Math.hypot(+H.st.gx-me.x,+H.st.gz-me.z);if(d>45){if(!mp2FarT)mp2FarT=T+5;const left=Math.ceil(mp2FarT-T);if(left>0){if(left!==mp2Warn){mp2Warn=left;toast('🌐 Estás muy lejos de '+(H.nm||'tu amigo')+'… te teletransportas en '+left,1.1)}}else{mp2FarT=0;mp2Warn=0;const a=(+H.st.yaw||0)+Math.PI;me.x=me.lx=+H.st.gx+Math.cos(a)*1.8;me.z=me.lz=+H.st.gz-Math.sin(a)*1.8;try{flash=.4}catch(e){}toast('✨ ¡Te teletransportaste con '+(H.nm||'tu amigo')+'!',1.4)}}else mp2FarT=0}}else mp2FarT=0}
/* puntito de conexión (el de Braulio ya tiene el suyo) */
setInterval(()=>{try{if(typeof modUpd==='function'||!document.createElement)return;let d=document.getElementById('mp2Dot');if(!d){d=document.createElement('div');d.id='mp2Dot';d.style.cssText='position:fixed;left:4px;bottom:4px;width:8px;height:8px;border-radius:50%;z-index:9999;pointer-events:none;opacity:.8';document.body.appendChild(d)}d.style.background=mpRoom?'#20e050':(!mpBase&&(mpNoClaude||mpTries>1))?'#ff2020':'#888'}catch(e){}},1000);
/* VR: los demás ven tus manos y tus saltos */
function mp2VR(){if(typeof vrOn==='undefined'||!vrOn||!vrRig)return null;const Q=PL();if(!Q)return null;try{vrRig.updateMatrixWorld(true)}catch(e){}const f={x:Math.cos(pyaw),z:-Math.sin(pyaw)},r={x:Math.sin(pyaw),z:Math.cos(pyaw)},fl=(Q.fy||0);const h=[null,null];
(vrGrips||[]).forEach(gr=>{const hd=gr.userData&&gr.userData.hd;if(!hd)return;const w=gr.getWorldPosition(new THREE.Vector3());const dx=w.x-Q.x,dy=w.y-fl-(vrMode==='gorilla'?vrGtY:0),dz=w.z-Q.z;h[hd==='left'?0:1]=[+(dx*r.x+dz*r.z).toFixed(2),+dy.toFixed(2),+(dx*f.x+dz*f.z).toFixed(2)]});
return{h,y:+(vrMode==='gorilla'?vrGtY:0).toFixed(2),l:vrMode==='legs'?1:0,hh:+(vrHeadH||1.6).toFixed(2),k:+((typeof vrK!=='undefined'&&vrMode==='legs')?vrK:1).toFixed(2),c:vrCol(),s:vrSock()}}
function mp2VRShow(){Object.values(mpPeers).forEach(P=>{const v=P.st&&P.st.vr,c=P.c;if(!c||!c.g)return;if(v&&v.l&&typeof mkVRBody==='function'){const vc=(typeof v.c==='string'&&/^#[0-9a-f]{6}$/i.test(v.c))?v.c:c.col;const vs=(typeof v.s==='string'&&/^(blanco|negro|rosa|rayas)?$/.test(v.s))?v.s:'';if(c.__vb&&c.__vb.key!==vc+'|'+vs){try{sc.remove(c.__vb.g)}catch(e){}c.__vb=null}if(!c.__vb){c.__vb=mkVRBody(vc,vs);sc.add(c.__vb.g)}const by=c.g.position.y;c.g.visible=false;const B=c.__vb;B.g.visible=true;B.g.position.set(c.x,by,c.z);B.g.rotation.set(0,+P.st.yaw||0,0);const vk=Math.max(1,Math.min(2.5,+v.k||1));B.g.scale.setScalar(vk);vrBodyPose(B,{hands:Array.isArray(v.h)?v.h.map(q=>Array.isArray(q)?new THREE.Vector3(q[2]/vk,q[1]/vk,q[0]/vk):null):null,headH:+v.hh||1.6,wx:c.x,wz:c.z,dt:1/30,showHead:true})}else if(c.__vb){try{sc.remove(c.__vb.g)}catch(e){}c.__vb=null}if(!v||!Array.isArray(v.h)){if(c.__vrH){c.__vrH.forEach(m=>{try{sc.remove(m)}catch(e){}});c.__vrH=null}return}
if(!c.__vrH){c.__vrH=[-1,1].map(k=>{const m=(typeof vrMkHand==='function')?vrMkHand(k):new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshStandardMaterial({color:'#3b3634'}));m.scale.setScalar(1.6);sc.add(m);return m})}
const lift=+v.y||0;if(lift>0)c.g.position.y+=lift;const yaw=+P.st.yaw||0,f={x:Math.cos(yaw),z:-Math.sin(yaw)},r={x:Math.sin(yaw),z:Math.cos(yaw)},bx=c.g.position.x,by=c.g.position.y,bz=c.g.position.z;
c.__vrH.forEach((m,i)=>{const q=v.h[i];if(!Array.isArray(q)||v.l){m.visible=false;return}m.visible=c.g.visible!==false;m.position.set(bx+r.x*q[0]+f.x*q[2],by+q[1],bz+r.z*q[0]+f.z*q[2]);m.rotation.set(0,yaw-Math.PI/2,0)})})}
