import re
p='/mnt/user-data/outputs/monstruo-monos-juego.html';h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
S=open('/home/claude/t7/fph.js').read()
rep("/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */",S+"\n/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */")
rep("a.hand.visible=a.up.visible=Q.lost!==a.k;a.st.visible=Q.lost===a.k;","a.hand.visible=a.up.visible=false;")
rep("T+=dt;try{nmSync()}catch(e){}","T+=dt;try{nmSync()}catch(e){}try{fphUpd(dt)}catch(e){if(!window.__fphE){window.__fphE=1;console.log('FPH ERR',e&&e.stack)}}")
rep("const H=HA[(R()*2)|0],tg=R()<.6?H.hand:H.up;","const H=HA[(R()*2)|0],tg=fphTgt(H,R()<.6);",2)
rep("function act(){","function act(){try{fphPunch()}catch(e){}")
open(p,'w').write(h)
open('/home/claude/game2.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
