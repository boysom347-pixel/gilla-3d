# Temporada 8 · capítulo 6: LO QUE SALIÓ DEL CHARCO (chapPick 68) — solo GitHub; va después de patch132
import re
p='/mnt/user-data/outputs/monstruo-monos-juego.html';h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
S=open('/home/claude/t7/s8g.js').read()
A="/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */"
rep(A,S+"\n"+A)
rep("||(s8f&&s8fOK(x,z))","||(s8f&&s8fOK(x,z))||(s8g&&s8gOK(x,z))")
rep("s8fUpd(dt);","s8fUpd(dt);s8gUpd(dt);")
rep("if(s8e)s8eClean();if(s8f)s8fClean();","if(s8e)s8eClean();if(s8f)s8fClean();if(s8g)s8gClean();")
n=h.count("&&!s8e&&!s8f){");assert n;rep("&&!s8e&&!s8f){","&&!s8e&&!s8f&&!s8g){",n)
rep("||s8e||s8f)return;const S=monShadow;","||s8e||s8f||s8g)return;const S=monShadow;")
rep("if(s8f||s8e||s8d||s8c)return 1;","if(s8g||s8f||s8e||s8d||s8c)return 1;")
rep("s8f?s8fBpm():","s8g?s8gBpm():s8f?s8fBpm():")
rep("s8f?s8fMus:","s8g?s8gMus:s8f?s8fMus:")
rep("function newLv(){return s8f||","function newLv(){return s8g||s8f||")
rep("if(ch3On&&s8f){if(cineCam||!s8fGo)return;","if(ch3On&&s8g){if(cineCam||!s8gGo)return;s8gAct();return}if(ch3On&&s8f){if(cineCam||!s8fGo)return;")
rep("if(ch3On&&s8f&&!over&&me){","if(ch3On&&s8g&&!over&&me){const lv='❤'.repeat(Math.max(0,3-ch5Knock-(me.lost?1:0)));const lb=s8gGo?s8gActLabel():'';$('cd').textContent=!s8gGo?'':lv+s8gHud();$('act').className=lb&&T>s8gLampT?'on':'';$('act').textContent=lb||'👊';$('crh').style.display='none';return}if(ch3On&&s8f&&!over&&me){")
rep("if(s8f)hit+=s8fPunch()}catch(e){}","if(s8f)hit+=s8fPunch();if(s8g)hit+=s8gPunch()}catch(e){}")
rep("{id:'all_game',","{id:'s8_6',name:'🖤 Lo que salió del charco',desc:'Escapaste del Charco con Nico, Lucho y Kiko.',hint:'Termina el capítulo 6 de la Temporada 8.'},{id:'all_game',")
rep("chapPick===69?gameS8f():","chapPick===69?gameS8f():chapPick===68?gameS8g():")
rep("chapPick===69?'🐒 TEMPORADA 8 · Cap 7: La fogata':","chapPick===69?'🐒 TEMPORADA 8 · Cap 7: La fogata':chapPick===68?'🐒 TEMPORADA 8 · Cap 6: Lo que salió del charco':")
rep("'🐒 EL ÚLTIMO MONO · Capítulo 5: Los verdaderos','🐒 EL ÚLTIMO MONO · Capítulo 7: La fogata']","'🐒 EL ÚLTIMO MONO · Capítulo 5: Los verdaderos','🐒 EL ÚLTIMO MONO · Capítulo 6: Lo que salió del charco','🐒 EL ÚLTIMO MONO · Capítulo 7: La fogata']")
rep("63,64,65,66,67,69].includes","63,64,65,66,67,68,69].includes")
rep("[63,64,65,66,67,69]]","[63,64,65,66,67,68,69]]")
open(p,'w').write(h)
open('/home/claude/game2.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
