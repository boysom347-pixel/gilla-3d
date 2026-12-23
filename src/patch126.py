p='/mnt/user-data/outputs/monstruo-monos-juego.html';o='/home/claude/gilla-3d/juego/index.html'
import os;os.makedirs(os.path.dirname(o),exist_ok=True)
h=open(p).read()
fb=open('/home/claude/t7/fb.js').read()
i=h.index('<script>')
h=h[:i]+'<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script><script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js"></script>\n<script>window.__fbNS="j";'+fb+'</script>\n'+h[i:]
open(o,'w').write(h)
