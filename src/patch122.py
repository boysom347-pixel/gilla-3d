import re
p='/mnt/user-data/outputs/monstruo-monos-juego.html';h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
S=open('/home/claude/t7/mp.js').read()
rep("/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */",S+"\n/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */")
rep("s8bUpd(dt);blkHoldUpd","s8bUpd(dt);try{mpUpd(dt)}catch(e){}blkHoldUpd")
open(p,'w').write(h)
open('/home/claude/game2.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
