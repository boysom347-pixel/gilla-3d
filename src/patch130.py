# Mete la canción del cap. 4 de la T8 (t7/drl.js) SOLO en el juego completo de GitHub (juego/): en Claude ya no cabe (32 MiB)
S=open('/home/claude/t7/drl.js').read()
for o in ('/home/claude/gilla-3d/juego/index.html',): # la de Braulio siempre abre La tienda, no la necesita
    h=open(o).read();i=h.index('<script>',h.index('</head>') if '</head>' in h else 0)
    h=h[:i]+'<script>'+S+'</script>\n'+h[i:];open(o,'w').write(h)
