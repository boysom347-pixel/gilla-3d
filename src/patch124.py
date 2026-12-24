p='/mnt/user-data/outputs/GILLA-3D.html';o='/home/claude/gilla-3d/index.html'
h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:90]);h=h.replace(a,b)
fb=open('/home/claude/t7/fb.js').read()
i=h.index('<script>')
h=h[:i]+'<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script><script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js"></script>\n<script>'+fb+'</script>\n'+h[i:]
rep("if(!msg||msg.isMe||modOwner)return;","if(!msg||msg.isMe||modOwner||!msg.own)return;")
# T8 y T9 solo para el creador: fuera de la versión de Braulio
import re
h=re.sub(r",\['🐒 TEMPORADA 8 · EL ÚLTIMO MONO',\[63,64,65,66,67,68,69,70,71,72\]\],\['🏙 TEMPORADA 9 · LA CIUDAD DE LOS MONOS',\[73\]\]","",h)
assert "TEMPORADA 9 · LA CIUDAD DE LOS MONOS',[73]]" not in h
rep("chapPick=chapPick%73+1;","chapPick=chapPick%73+1;if(chapPick>=63)chapPick=1;")
rep("else if(chapStart2)(chapPick===73","else if(chapStart2)((chapPick>=63&&chapPick<=73&&(chapPick=1)),chapPick===73")
rep("localStorage.getItem('mm_cap'))?+localStorage.getItem('mm_cap'):1}catch(e){}","localStorage.getItem('mm_cap'))?+localStorage.getItem('mm_cap'):1;if(chapPick>=63&&chapPick<=73)chapPick=1}catch(e){}")
open(o,'w').write(h)
