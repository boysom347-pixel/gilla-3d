import re
p='/mnt/user-data/outputs/GILLA-3D.html'
h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:90]);h=h.replace(a,b)
S=open('/home/claude/t7/mod.js').read()
M="/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */"
rep(M,S+"\n"+M)
rep("try{mpUpd(dt)}catch(e){}","try{mpUpd(dt)}catch(e){}try{modUpd(dt)}catch(e){}")
rep("function movePlayer(dt){","function movePlayer(dt){if(modLock>T)return;")
rep("function s8bMkUpd(M,dt){","function s8bMkUpd(M,dt){if(modFrzT>T){try{pose(M.o,0)}catch(e){}M.o.g.position.y+=M.f*S8B_FH;return}")
rep("function s8bOK(x,z){if(!s8bWK)return false;const lx=x-TX11;","function s8bOK(x,z){if(!s8bWK)return false;const lx=x-TX11;if(modFly)return Math.abs(lx)<418&&Math.abs(z)<418;")
rep("function ch5Hurt(msg){","function ch5Hurt(msg){if(modOwner&&modSecret)return;")
rep("try{trUpd(dt)}catch(e){}","try{if(!modOwner)trUpd(dt)}catch(e){}")
rep("*(s8b&&trSlow?.35:1)*(s8b?1.2:1)}","*(s8b&&trSlow?.35:1)*(s8b?1.2:1)*(modFly?2:1)}")
rep("let h=mpActive()?mpUid:null,ht=mpActive()?mpT0:Infinity;","const __me=mpActive()&&!modOwner;let h=__me?mpUid:null,ht=__me?mpT0:Infinity;")
rep("try{mpRoom.presence(mpPayload())}catch(e){}","try{if(modReady())mpRoom.presence(modTag(mpPayload()))}catch(e){}")
rep("try{mpRoom.presence({ch:chapPick,","try{if(modReady())mpRoom.presence(modTag({ch:chapPick,")
rep("nm:mpName(),x:0,z:0})}catch(e){}","nm:mpName(),x:0,z:0}))}catch(e){}")
rep("toast(code==='TODOS'?'🌐 ¡Conectado al multijugador!':'🌐 Estás en la sala '+code,1.8)","if(modOwner)toast('👑 Conectado: esperando a Braulio',1.8)")
rep("function trJumpscare(){if(trJS&&trJS.visible)return;","function trJumpscare(){if(trJSdone>=1&&!trJS__g){trJS__g=1;trJSdone++;modGlitchJS();return}if(trJS&&trJS.visible)return;")
rep("mpMine='MONO '+(100+Math.floor(Math.random()*900))","mpMine=(typeof trNm!=='undefined'&&trNm)||'BRAULIO'")
rep("</head>","<style>#nmMp{display:none!important}</style></head>")
open(p,'w').write(h)
open('/home/claude/game3.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
