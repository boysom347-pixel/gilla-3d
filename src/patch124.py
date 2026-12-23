p='/mnt/user-data/outputs/GILLA-3D.html';o='/home/claude/gilla-3d/index.html'
h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:90]);h=h.replace(a,b)
fb=open('/home/claude/t7/fb.js').read()
i=h.index('<script>')
h=h[:i]+'<script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js"></script><script src="https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js"></script>\n<script>'+fb+'</script>\n'+h[i:]
rep("if(!msg||msg.isMe||modOwner)return;","if(!msg||msg.isMe||modOwner||!msg.own)return;")
open(o,'w').write(h)
