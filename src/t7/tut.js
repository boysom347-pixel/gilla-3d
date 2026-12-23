/* ---------- TUTORIAL INTERACTIVO en el cuarto del capítulo 1 ---------- */
var tutOn=false,tutStep=0,tutBox=null,tutD={};
const TUT_STEPS=[
 {t:'🕹️ Muévete',d:'Usa el círculo de abajo a la izquierda para caminar.',ok:()=>tutD.mv>4},
 {t:'👀 Mira a tu alrededor',d:'Arrastra el dedo en la pantalla (fuera de los botones) para voltear.',ok:()=>tutD.look>1.4},
 {t:'🗣️ Habla con un mono',d:'Acércate a un mono y toca el botón rojo «Hablar».',ok:()=>tutD.talk},
 {t:'🐒 Que te siga',d:'Junto a un mono, toca «¡Sígueme!». Los monos que te siguen escapan contigo.',ok:()=>{try{return chars.some(c=>c!==me&&c.mode==='follow')}catch(e){return false}}},
 {t:'💨 Esquiva',d:'Toca «Esquivar» para hacerte a un lado rápido. Sirve para que no te atrapen.',ok:()=>tutD.dodge},
 {t:'🛡️ Bloquea',d:'Toca «Bloquear» para cubrirte de un golpe.',ok:()=>tutD.block},
 {t:'❤️ Tus vidas',d:'Arriba a la derecha están tus vidas. Si un monstruo te atrapa pierdes una. En los capítulos de pelea también sale «Pegar» 👊.',ok:()=>T>tutD.t+7},
 {t:'🚪 ¡Ya sabes jugar!',d:'Explora el cuarto y busca la salida (pared del fondo, a la derecha)… pero cuidado, algo viene 👀',ok:()=>T>tutD.t+6}];
function tutStart(){if(typeof trNm!=='undefined'){try{s8tShow(true)}catch(e){}return}
tutOn=true;tutStep=0;tutD={t:0};try{chapPick=1;capBtn()}catch(e){}try{startGame(mode==='monstruo'?'mono':undefined)}catch(e){try{startGame()}catch(x){}}toast('📖 Tutorial: sigue las instrucciones de arriba',2.5)}
function tutDraw(done){if(!document.createElement||!document.body)return;if(!tutBox){tutBox=document.createElement('div');tutBox.style.cssText='position:fixed;left:50%;top:86px;transform:translateX(-50%);width:88%;max-width:420px;z-index:9990;pointer-events:none;background:rgba(20,14,32,.88);border:3px solid #c8a040;border-radius:16px;padding:10px 14px;color:#fff;font-family:system-ui;text-align:center;box-shadow:0 4px 18px rgba(0,0,0,.5)';document.body.appendChild(tutBox)}
const S=TUT_STEPS[tutStep];if(!S)return;tutBox.innerHTML='<div style="font-size:12px;opacity:.7">📖 TUTORIAL · paso '+(tutStep+1)+' de '+TUT_STEPS.length+'</div><div style="font:900 21px system-ui;color:'+(done?'#5ee07a':'#ffd060')+';margin:2px 0">'+(done?'✅ ':'')+S.t+'</div><div style="font-size:16px;line-height:1.3">'+S.d+'</div>'}
function tutEnd(){tutOn=false;try{if(tutBox)tutBox.remove()}catch(e){}tutBox=null;try{localStorage.setItem('mm_tutdone','1')}catch(e){}}
function tutUpd(dt){if(!tutOn)return;let menu=false;try{menu=$('menu').style.display==='flex'}catch(e){}
if(!me||over||menu||chapPick>=2||mode==='monstruo'){if(T>(tutD.t||0)+3)tutEnd();return}
if(!tutD.t){tutD.t=T;tutD.x=me.x;tutD.z=me.z;tutD.yaw=pyaw;tutD.mv=0;tutD.look=0;tutDraw(false)}
tutD.mv=Math.hypot(me.x-tutD.x,me.z-tutD.z);let dy=pyaw-tutD.yaw;tutD.yaw=pyaw;if(Math.abs(dy)<1)tutD.look+=Math.abs(dy);
try{if(dodgeCd>T)tutD.dodge=true}catch(e){}try{if(blockT>T)tutD.block=true}catch(e){}
if(tutD.wait){if(T>tutD.wait){tutD.wait=0;tutStep++;if(tutStep>=TUT_STEPS.length){tutEnd();toast('🎉 ¡Terminaste el tutorial!',2.5);return}tutD.t=T;tutD.x=me.x;tutD.z=me.z;tutD.look=0;tutD.talk=false;tutD.dodge=false;tutD.block=false;tutDraw(false)}return}
const S=TUT_STEPS[tutStep];let ok=false;try{ok=S.ok()}catch(e){}if(ok){tutD.wait=T+1.3;tutDraw(true);try{tone(660,990,.12,'sine',.07);setTimeout(()=>tone(990,1320,.15,'sine',.07),120)}catch(e){}}}
// detectar cuando habla con un mono
try{const __act=act;act=function(){if(tutOn){try{if(nearNPC())tutD.talk=true}catch(e){}}return __act.apply(this,arguments)}}catch(e){}
