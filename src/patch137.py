# Temporada 9 · LA CIUDAD DE LOS MONOS · capítulo 1 (chapPick 73) — solo GitHub; va después de patch136
import re
p='/mnt/user-data/outputs/monstruo-monos-juego.html';h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
S=open('/home/claude/t7/s9a.js').read()
A="/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */"
rep(A,S+"\n"+A)
rep("||(s8k&&s8kOK(x,z))","||(s8k&&s8kOK(x,z))||(s9a&&s9aOK(x,z))")
rep("s8kUpd(dt);","s8kUpd(dt);s9aUpd(dt);")
rep("if(s8j)s8jClean();if(s8k)s8kClean();","if(s8j)s8jClean();if(s8k)s8kClean();if(s9a)s9aClean();")
n=h.count("&&!s8j&&!s8k){");assert n;rep("&&!s8j&&!s8k){","&&!s8j&&!s8k&&!s9a){",n)
rep("||s8j||s8k)return;const S=monShadow;","||s8j||s8k||s9a)return;const S=monShadow;")
rep("if(s8k||s8j||s8h||s8g||s8f||s8e||s8d||s8c)return 1;","if(s9a||s8k||s8j||s8h||s8g||s8f||s8e||s8d||s8c)return 1;")
rep("s8k?s8kBpm():","s9a?s9aBpm():s8k?s8kBpm():")
rep("s8k?s8kMus:","s9a?s9aMus:s8k?s8kMus:")
rep("function newLv(){return s8k||","function newLv(){return s9a||s8k||")
rep("if(ch3On&&s8k){if(cineCam||!s8kGo)return;","if(ch3On&&s9a){if(cineCam||!s9aGo)return;s9aAct();return}if(ch3On&&s8k){if(cineCam||!s8kGo)return;")
rep("if(ch3On&&s8k&&!over&&me){","if(ch3On&&s9a&&!over&&me){const lb=s9aGo?s9aActLabel():'';$('cd').textContent='';$('act').className=lb?'on':'';$('act').textContent=lb||'👊';$('crh').style.display='none';return}if(ch3On&&s8k&&!over&&me){")
rep("{id:'all_game',","{id:'s9_1',name:'🏙 La ciudad escondida',desc:'Viste los ojos amarillos en la coladera.',hint:'Termina el capítulo 1 de la Temporada 9.'},{id:'all_game',")
rep("chapPick===72?gameS8k():","chapPick===73?gameS9a():chapPick===72?gameS8k():")
rep("chapPick===72?'🐒 TEMPORADA 8 · Cap 10: Amanecer (final)':","chapPick===73?'🏙 TEMPORADA 9 · Cap 1: La ciudad escondida':chapPick===72?'🐒 TEMPORADA 8 · Cap 10: Amanecer (final)':")
rep("%72+1","%73+1")
rep("'🐒 EL ÚLTIMO MONO · Capítulo 10: Amanecer']","'🐒 EL ÚLTIMO MONO · Capítulo 10: Amanecer','🏙 LA CIUDAD DE LOS MONOS · Capítulo 1: La ciudad escondida']")
rep("63,64,65,66,67,68,69,70,71,72].includes","63,64,65,66,67,68,69,70,71,72,73].includes")
rep("['🐒 TEMPORADA 8 · EL ÚLTIMO MONO',[63,64,65,66,67,68,69,70,71,72]]","['🐒 TEMPORADA 8 · EL ÚLTIMO MONO',[63,64,65,66,67,68,69,70,71,72]],['🏙 TEMPORADA 9 · LA CIUDAD DE LOS MONOS',[73]]")
open(p,'w').write(h)
open('/home/claude/game2.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
