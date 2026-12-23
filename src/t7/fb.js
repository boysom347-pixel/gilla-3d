/* GILLA 3D web: salas de multijugador con Firebase (reemplaza las salas de Claude) */
(function(){
window.__fbShim=true;
const CFG={apiKey:"AIzaSyB_eMajBSVBji13XBOmQHbH8T09Xr0iQYI",authDomain:"gilla-3d-cd766.firebaseapp.com",databaseURL:"https://gilla-3d-cd766-default-rtdb.firebaseio.com",projectId:"gilla-3d-cd766",storageBucket:"gilla-3d-cd766.firebasestorage.app",messagingSenderId:"458731806398",appId:"1:458731806398:web:630f8122b14f0c8179c8ef"};
const OWN_H='fc5bca51775df80e324302c5a78d7a84c19ea606b8c7a1a89cbf66faa20784cb';
let db=null,ready=null,skew=0;
const myId=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
function isOwn(){try{return localStorage.getItem('gilla_own')===OWN_H}catch(e){return false}}
function init(){if(ready)return ready;ready=new Promise(res=>{let n=0;(function w(){if(window.firebase&&firebase.database){try{if(!firebase.apps.length)firebase.initializeApp(CFG);db=firebase.database();try{db.ref('.info/serverTimeOffset').on('value',s=>{skew=s.val()||0})}catch(e){}res(db)}catch(e){res(null)}}else if(++n<60)setTimeout(w,500);else res(null)})()});return ready}
const TS=()=>firebase.database.ServerValue.TIMESTAMP;
function mkRoom(name){
 const key=String(name).replace(/[.#$\[\]\/]/g,'_');
 const base=db.ref('salas/'+(window.__fbNS||'b')+'_'+key),me=base.child('peers/'+myId);
 try{me.onDisconnect().remove()}catch(e){}
 let cur={},last=0,pend=null,left=false;const offs=[];
 function flush(){pend=null;last=Date.now();if(left)return;me.set({p:cur,t:TS()}).catch(()=>{})}
 const R={name,
  presence(patch){if(left)return Promise.resolve();for(const k in patch){if(patch[k]===null)delete cur[k];else cur[k]=patch[k]}const now=Date.now();if(now-last>110)flush();else if(!pend)pend=setTimeout(flush,110-(now-last));return Promise.resolve()},
  onPeers(fn){const ref=base.child('peers');const h=snap=>{const v=snap.val()||{};const now=Date.now()+skew;const peers=Object.keys(v).filter(id=>v[id]&&v[id].p&&(id===myId||!v[id].t||now-v[id].t<45000)).map(id=>({peer:id,by:null,isMe:id===myId,sameTab:id===myId,kind:'viewer',guest:false,presence:v[id].p,updatedAt:Date.now()}));try{fn({peers,joined:[],left:[],updated:[]})}catch(e){}};ref.on('value',h);const off=()=>ref.off('value',h);offs.push(off);return off},
  on(topic,fn){const q=base.child('ev/'+topic).orderByChild('t').startAt(Date.now()+skew-1500);const h=s=>{const v=s.val();if(!v)return;try{fn({topic,data:v.d,peer:v.f,by:null,isMe:v.f===myId,sameTab:v.f===myId,kind:'viewer',guest:false,own:!!v.o})}catch(e){}};q.on('child_added',h);const off=()=>q.off('child_added',h);offs.push(off);return off},
  emit(topic,data){const r=base.child('ev/'+topic).push();try{r.onDisconnect().remove()}catch(e){}return r.set({d:data===undefined?null:data,f:myId,o:isOwn()?1:0,t:TS()}).then(()=>{setTimeout(()=>{r.remove().catch(()=>{})},15000)})},
  peers(){return[]},connected(){return true},onConnection(fn){setTimeout(()=>fn(true),0);return()=>{}},
  leave(){left=true;offs.forEach(f=>{try{f()}catch(e){}});return me.remove().catch(()=>{})}};
 flush();return R}
window.claude={use:async function(n){if(n==='user')return{isOwner:async()=>isOwn(),canEdit:async()=>isOwn()};if(n==='room'){const d=await init();if(!d)return null;return{join:async nm=>mkRoom(nm)}}return null}};
// 🔒 modo creador: 5 toques rápidos en la esquina de arriba a la izquierda
let taps=[];
window.addEventListener('pointerdown',async e=>{if(e.clientX>70||e.clientY>70)return;const now=Date.now();taps=taps.filter(t=>now-t<2500);taps.push(now);if(taps.length<5)return;taps=[];
 if(isOwn()){if(confirm('¿Salir del modo creador en este teléfono?')){try{localStorage.removeItem('gilla_own')}catch(x){}location.reload()}return}
 const pw=prompt('🔒');if(!pw)return;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pw.trim()));const h=[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');if(h===OWN_H){localStorage.setItem('gilla_own',h);alert('👑 Modo creador activado');location.reload()}}catch(x){}},true);
})();
