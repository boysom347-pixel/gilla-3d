p='/mnt/user-data/outputs/monstruo-monos-juego.html'
h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:90]);h=h.replace(a,b)
S=open('/home/claude/t7/s8i.js').read()+"\n"+open('/home/claude/t7/s8t.js').read()+"\n"+open('/home/claude/t7/tut.js').read()+"\n"+open('/home/claude/t7/vrbody.js').read()+"\n"+open('/home/claude/t7/vr.js').read()+"\n"+open('/home/claude/t7/mp2.js').read()
M="/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */"
rep(M,S+"\n"+M)
rep("if(!s8bGo||cineCam||over)return;","if(!s8bGo||cineCam||over)return;try{s8tUpd()}catch(e){}try{s8iUpd(dt)}catch(e){if(!window.__s8iE){window.__s8iE=1;console.log('S8I ERR',e&&e.stack)}}")
rep("s8b=true;s8bGo=false;s8bSt=0;","s8b=true;s8bGo=false;s8bSt=0;try{s8iReset()}catch(e){}")
rep("try{mpUpd(dt)}catch(e){}","try{mpUpd(dt)}catch(e){}try{tutUpd(dt)}catch(e){}try{vrUpd(dt)}catch(e){if(!window.__vrE){window.__vrE=1;console.log('VR ERR',e&&e.stack)}}try{mp2Upd(dt)}catch(e){if(!window.__mp2E){window.__mp2E=1;console.log('MP2 ERR',e&&e.stack)}}")
rep("yaw:+pyaw.toFixed(2),nm:mpName(),x:0,z:0","yaw:+pyaw.toFixed(2),...mp2Extra(),nm:mpName(),x:0,z:0")
rep("nm:mpName(),col:'#d84a4a'","nm:mpName(),cs:mp2Cos(),vr:mp2VR(),col:'#d84a4a'")
rep("if(!arcOn)calm-=.25","if(!arcOn&&!tutOn)calm-=.25")
rep("function loop(now){requestAnimationFrame(loop);","function loop(now,xf){if(vrOn&&!xf){requestAnimationFrame(loop);return}if(!xf)requestAnimationFrame(loop);")
rep("function rs(){","function rs(){if(R.xr&&R.xr.isPresenting)return;")
open(p,'w').write(h)
import re
open('/home/claude/game2.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
