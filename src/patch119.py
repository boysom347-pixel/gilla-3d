import re
p='/mnt/user-data/outputs/monstruo-monos-juego.html';h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:80]);h=h.replace(a,b)
S=open('/home/claude/t7/csk.js').read()
rep("/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */",S+"\n/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */")
n=h.count("wvReg(mkMon2(),'sk')");print('sk',n);rep("wvReg(mkMon2(),'sk')","wvReg(cvReg(mkMon2(),mkSkull),'sk')",n)
rep("try{o=mkMon2()}catch(e){}if(!o)return null;try{wvReg(o,'sk')","try{o=mkMon2()}catch(e){}if(!o)return null;try{cvReg(o,mkSkull)}catch(e){}try{wvReg(o,'sk')")
rep("'Skull','El monstruo calavera',","'Skull','El monstruo calavera (modelo GILLA · clásico: mi versión)',")
open(p,'w').write(h)
open('/home/claude/game2.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
