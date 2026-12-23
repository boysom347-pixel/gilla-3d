p='/mnt/user-data/outputs/monstruo-monos-juego.html'
h=open(p).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:90]);h=h.replace(a,b)
# guardar el mono serio (temporadas 1-7) antes de hacerlo tierno
_i=h.index('function mkCharP(');_j=h.index('\nfunction ',_i+10);OLD=h[_i:_j].replace('function mkCharP(','function mkCharPOld(',1)
# mono original más tierno: cabeza grande, ojos enormes con brillos, cachetes, sonrisa
rep("hdG.add(fs(.4,.95,1,1));","hdG.add(fs(.4,.95,1,1));hdG.scale.setScalar(1.17);")
rep("const brow=fs(.2,.62,.42,1.65);brow.position.set(.25,.17,0);","const brow=fs(.2,.5,.3,1.45);brow.position.set(.22,.21,0);")
rep("const ear=fs(.17,.5,1,.32,GF);","const ear=fs(.21,.5,1,.34,GF);")
rep("const w=sph(.085,'#f4f5f7',.6,1.05,1);w.position.set(.4,.08,k*.15);hdG.add(w);const ir=sph(.058,'#3a2a1c',.55,1,1);ir.position.set(.44,.075,k*.15);hdG.add(ir);\nconst pu=sph(.032,'#050505',.5,1,1);pu.position.set(.468,.075,k*.15);hdG.add(pu);const hl=sph(.014,'#ffffff');hl.position.set(.476,.1,k*.135);hdG.add(hl);",
"const w=sph(.118,'#f8f9fb',.55,1.12,1);w.position.set(.385,.05,k*.17);hdG.add(w);const ir=sph(.088,'#3a2414',.5,1.08,1);ir.position.set(.43,.04,k*.17);hdG.add(ir);\nconst pu=sph(.052,'#050505',.45,1.05,1);pu.position.set(.465,.04,k*.17);hdG.add(pu);const hl=sph(.027,'#ffffff');hl.position.set(.486,.078,k*.148);hdG.add(hl);const hl2=sph(.012,'#ffffff');hl2.position.set(.486,.01,k*.192);hdG.add(hl2);const bl=sph(.075,'#ff8fa8',.22,.6,1);bl.position.set(.42,-.13,k*.27);hdG.add(bl);")
rep("const mo=box(.015,.016,.17,'#2c2c30');mo.position.set(.485,-.18,0);hdG.add(mo);",
"const mo=box(.001,.001,.001,'#2c2c30');[-1,1].forEach(k=>{const a=new THREE.Mesh(new THREE.TorusGeometry(.04,.011,6,12,Math.PI),M('#2c2c30'));a.position.set(.5,-.15,k*.04);a.rotation.set(0,Math.PI/2,Math.PI);hdG.add(a)});")
# más flaco
rep("const body=new THREE.Group();body.position.y=.95;g.add(body);","const body=new THREE.Group();body.position.y=.95;body.scale.set(.82,1,.82);g.add(body);",1)
# cabeza redonda con cara de corazón
rep("hdG.add(fs(.4,.95,1,1));hdG.scale.setScalar(1.17);","hdG.add(fs(.4,1,1,1));hdG.scale.setScalar(1.12);")
rep("const face=fs(.3,.55,.82,1.05,GF);face.position.set(.25,-.02,0);hdG.add(face);","[-1,1].forEach(k=>{const fe=fs(.19,.5,.78,.8,GF);fe.position.set(.27,.05,k*.13);hdG.add(fe)});const face=fs(.24,.52,.6,1.05,GF);face.position.set(.27,-.1,0);hdG.add(face);")
rep("const muz=fs(.18,.7,.62,1.1,GF);muz.position.set(.36,-.13,0);hdG.add(muz);","const muz=fs(.15,.7,.62,1.15,GF);muz.position.set(.38,-.14,0);hdG.add(muz);")
# el tierno solo en la Temporada 8; las anteriores siguen con el serio
_i=h.index('function mkCharP(');h=h[:_i]+"var mkCuteF=null;function mkCute(){if(mkCuteF!==null)return mkCuteF;try{if((typeof s8a!=='undefined'&&s8a)||(typeof s8b!=='undefined'&&s8b)||(typeof s8c!=='undefined'&&s8c)||(typeof s8d!=='undefined'&&s8d)||(typeof s8e!=='undefined'&&s8e))return true;return chapPick>=63&&chapPick<=69}catch(e){return false}}\nfunction mkCharP(col,x,z,kind){return mkCute()?mkCharPCute(col,x,z,kind):mkCharPOld(col,x,z,kind)}\n"+OLD+"\nfunction mkCharPCute("+h[_i+len('function mkCharP('):]
rep("['Versión 3','El mono de ahora',CUR(mkChar,['#52b43a',0,0,'mk'])]","['Versión 3','El mono serio (Temporadas 1 a 7)',()=>{mkCuteF=false;try{return CUR(mkChar,['#52b43a',0,0,'mk'])()}finally{mkCuteF=null}}],['Versión 4','El mono tierno (Temporada 8)',()=>{mkCuteF=true;try{return CUR(mkChar,['#52b43a',0,0,'mk'])()}finally{mkCuteF=null}}]")
open(p,'w').write(h)
import re
open('/home/claude/game2.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
