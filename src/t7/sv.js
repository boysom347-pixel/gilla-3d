/* ---------- 💾 partida guardada + final "te pasaste todo el juego" ---------- */
var SV_STORY=null,svRun=null,svPrevVis=true,svPrevCap=-1,svSpdOn=true;
try{svRun=JSON.parse(localStorage.getItem('mm_run')||'null')}catch(e){svRun=null}try{svSpdOn=localStorage.getItem('mm_spd')!=='off'}catch(e){}
function svStory(){if(!SV_STORY){SV_STORY=[];try{CHSEC.slice(0,7).forEach(s=>s[1].forEach(n=>{if(typeof n==='number')SV_STORY.push(n)}))}catch(e){}}return SV_STORY}
function svSave(){try{localStorage.setItem('mm_run',JSON.stringify(svRun))}catch(e){}}
function svHas(){return typeof got!=='undefined'&&got.includes('all_game')}
function fsSpd(){return svHas()&&svSpdOn&&mode!=='monstruo'}
function svStart(chain){if(mode==='monstruo')return;const S=svStory(),j=S.indexOf(chapPick);if(j<0)return;
if(j===0&&!(svRun&&svRun.i===0)){svRun={i:0,done:false};svSave();return}
if(!svRun)return;if(j===svRun.i)return;
if(j===svRun.i+1&&(svRun.done||chain)){svRun={i:j,done:false};svSave();return}
svRun=null;svSave();try{toast('🏃 Saltaste capítulos: la partida completa se reinicia en el Capítulo 1',3)}catch(e){}}
function svWatch(){const m=$('menu');if(!m)return;const vis=m.style.display!=='none';
if(!vis&&svPrevVis)svStart(false);else if(!vis&&svPrevCap!==chapPick&&svPrevCap>0)svStart(true);
svPrevVis=vis;svPrevCap=chapPick}
function svOnMenu(t,s){if(mode==='monstruo'||!svRun)return null;const vis=$('menu')&&$('menu').style.display!=='none';if(vis)return null;if(/GAME OVER|SE TE ESCAP/.test(t||''))return null;const S=svStory();if(S[svRun.i]!==chapPick)return null;
svRun.done=true;svSave();if(svRun.i===S.length-1){const first=unlock('all_game');svRun=null;svSave();
return{t:'🏆 ¡TE PASASTE TODO EL JUEGO!',s:'Terminaste las 7 temporadas, del Capítulo 1 al final, en UNA SOLA PARTIDA.\n\n'+(first?'🎁 RECOMPENSA DESBLOQUEADA: ⚡ MÁS VELOCIDAD\nTu mono ahora corre 30% más rápido en todos los capítulos (lo puedes apagar en ⚙ Opciones).':'⚡ Ya tenías la recompensa de más velocidad.')+'\n\n— — —\n'+s}}return null}
function svProg(){const S=svStory();if(!svRun)return'';return '🏃 Partida completa: capítulo '+(svRun.i+1)+' de '+S.length+(svRun.done?' ✓':'')}
