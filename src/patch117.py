import re
p='/mnt/user-data/outputs/monstruo-monos-juego.html';h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
S=open('/home/claude/t7/sv.js').read()
rep("/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */",S+"\n/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */")
rep("try{fphUpd(dt)}catch(e){","try{svWatch()}catch(e){}try{fphUpd(dt)}catch(e){")
rep("function showMenu(t,s,b,id){","function showMenu(t,s,b,id){try{const r=svOnMenu(t,s);if(r){t=r.t;s=r.s}}catch(e){}")
rep("{id:'s7_5',","{id:'all_game',name:'🏆 Te pasaste todo el juego',desc:'Terminaste las 7 temporadas en una sola partida. Recompensa: ⚡ más velocidad.',hint:'Pasa todo el juego, del Capítulo 1 al final de la Temporada 7, en una sola partida (sin saltarte capítulos).'},{id:'s7_5',")
rep("Q.lost?.92:1)*","Q.lost?.92:1)*(fsSpd()?1.3:1)*")
rep("nmSet2('nmPlay','▶ '+($('mb').textContent||'Jugar'));const c5=($('mb5').textContent||'').replace(/^📖\\s*/,'');nmSet2('nmCapN',c5);",
"const c5=($('mb5').textContent||'').replace(/^📖\\s*/,'');nmSet2('nmPlay',home&&(chapPick>1||svRun)?'💾 Continuar partida<small>'+c5+'</small>':'▶ '+($('mb').textContent||'Jugar'),true);nmSet2('nmCapN',c5);nmSet2('nmRun',home?svProg():'');const sp=$('nmSpd');if(sp){const hv=svHas();if(nmC.spdV!==hv){nmC.spdV=hv;sp.style.display=hv?'block':'none'}nmSet2('nmSpd',svSpdOn?'⚡ Velocidad extra: SÍ (toca para quitar)':'⚡ Velocidad extra: NO (toca para poner)')}")
rep('<button class="nb big" id="nmPlay">▶ Jugar</button>','<button class="nb big" id="nmPlay">▶ Jugar</button><div id="nmRun" style="font-size:12px;text-align:center;opacity:.8;margin-top:-4px"></div>')
rep('<button class="nb cG" id="nmMdl"></button>','<button class="nb cF" id="nmSpd" style="display:none"></button><button class="nb cG" id="nmMdl"></button>')
rep("on('nmOld',()=>nmSet(false));","on('nmOld',()=>nmSet(false));on('nmSpd',()=>{svSpdOn=!svSpdOn;try{localStorage.setItem('mm_spd',svSpdOn?'on':'off')}catch(e){}});")
open(p,'w').write(h)
open('/home/claude/game2.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
