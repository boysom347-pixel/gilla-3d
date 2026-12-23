import re,shutil
src='/mnt/user-data/outputs/monstruo-monos-juego.html';p='/mnt/user-data/outputs/GILLA-3D.html'
h=open(src).read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:90]);h=h.replace(a,b)
S=open('/home/claude/t7/troll.js').read()
rep("/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */",S+"\n/* ---------- TEMPORADA 3 · capítulo 5: PROYECTO TITÁN ---------- */")


rep("if(f==2)s8bStores.push","if(f==2)s8bStores.push") if h.count("if(f==2)s8bStores.push")==1 else None
rep("if(s8bSeg){s8bSeg.type='seg';s8bSeg.nm='SEGURIDAD'}}","if(s8bSeg){s8bSeg.type='seg';s8bSeg.nm='SEGURIDAD'}if(typeof trPlan==='function')trPlan()}")
rep("if(s8bFl==2&&!s8bSecOpen&&s8bSeg&&s8bSeg.doorR){","if(typeof trParty!=='undefined'&&trParty&&!trPartyOK(x,z))return false;if(s8bFl==2&&!s8bSecOpen&&s8bSeg&&s8bSeg.doorR){")
rep("function s8bUpd(dt){if(!s8b||!me)return;","function s8bUpd(dt){if(!s8b||!me)return;try{trUpd(dt)}catch(e){}")
rep("if(keys.arrowleft)pyaw+=dt*2.2;if(keys.arrowright)pyaw-=dt*2.2;\nconst l=Math.hypot(jx,jy);","if(keys.arrowleft)pyaw+=dt*2.2;if(keys.arrowright)pyaw-=dt*2.2;if(trInv&&s8b){jx=-jx;jy=-jy}\nconst l=Math.hypot(jx,jy);")
rep("*(s8b&&s8bRunOn?1.55:1)}","*(s8b&&s8bRunOn?1.55:1)*(s8b&&trSlow?.35:1)}")
rep("me.x>TX11+407.6&&Math.abs(me.z-400)<3){s8bGo=false;s8bSt=9}","me.x>TX11+407.6&&Math.abs(me.z-400)<3){if(trWinTroll())return;s8bGo=false;s8bSt=9}")
rep("if(E){let t=E.f+E.dir;if(t>2||t<0){E.dir=-E.dir;t=E.f+E.dir}E.tf=t;E.mv=true;s8bRide=E;","if(E){let t=E.f+E.dir;if(t>2||t<0){E.dir=-E.dir;t=E.f+E.dir}t=trElevTarget(E,t);E.tf=t;E.mv=true;s8bRide=E;")
rep("if(Math.abs(ty-E.y)<.01){E.y=ty;E.mv=false;E.f=E.tf;","if(Math.abs(ty-E.y)<.01){E.y=ty;E.mv=false;E.f=E.tf;if(s8bRide!==E&&near&&s8bFl===E.f&&s8bNearCall()===E)trElevArrive(E,false);")
rep("if(!byR){try{mpPicked(P)}catch(e){}}","if(!byR){try{mpPicked(P)}catch(e){}}if(P.fake){if(!byR){trConfetti(P.x,P.f*S8B_FH+1.2,P.z);toast('🎉 ¡CAÍSTE! Ese fusible era FALSO 😂',1.8)}continue}")
rep("if(s8bSt==0&&s8bParts.length){let P=null,bd=1e9;s8bParts.forEach(q=>{","if(s8bSt==0&&s8bParts.length){let P=null,bd=1e9;s8bParts.forEach(q=>{if(q.fake)return;")
rep("const cp=s8bSeg?","trFakes();const cp=s8bSeg?")
rep("if(sees){if(M.st!=='chase'&&!pl.remote){toast('👁 ¡UN MANIKI TE VIO!',1.2);","if(sees){if(M.st!=='chase'&&Math.random()<.3)M.dance=T+2.6;if(M.st!=='chase'&&!pl.remote){if(M.dance>T)setTimeout(()=>toast('🕺 ¿El Maniki está… BAILANDO?',1.4),50);toast('👁 ¡UN MANIKI TE VIO!',1.2);")
rep("o.g.visible=true;if(T<M.stun){o.walking=false;return}","o.g.visible=true;if(T<M.stun){o.walking=false;return}if(M.dance&&T<M.dance){o.walking=false;M.yaw+=dt*9;o.yaw=o.tyaw=M.yaw;M.seenT=T;return}")
rep("K.o.g.position.y+=K.f*S8B_FH}});","K.o.g.position.y+=K.f*S8B_FH+(K.dance&&T<K.dance?Math.abs(Math.sin(T*10))*.45:0)}});")

rep("S8B_NP=5,","S8B_NP=3,")
rep("const cand=s8bStores.filter(S=>S.f===2&&S.i===7&&S.j===7&&S.side==='N');","const cand=s8bStores.filter(S=>S.f===2&&S.i===1&&S.j===0&&S.side==='N');")
rep("if(s8bFl==0&&lx<-407.4)return false;\nif(s8bFl==0&&lx>407.4&&!s8bGate)return false;","if(s8bFl==0&&lx<-407.4&&!s8bGate)return false;\nif(s8bFl==0&&lx>407.4)return false;")
rep("const gw=new THREE.Group();gw.position.set(TX11-407.6,0,-400);mall11.add(gw);","const gw=new THREE.Group();gw.position.set(TX11-407.6,0,-400);mall11.add(gw);s8bGateW=gw;")
rep("me.x>TX11+407.6&&Math.abs(me.z-400)<3){","me.x<TX11-407.6&&Math.abs(me.z+400)<3){")
rep("else if(s8bSt==3){tx=TX11+410;tz=400;tf=0;nm='🚪 SALIDA'}","else if(s8bSt==3){tx=TX11-410;tz=-400;tf=0;nm='🚪 SALIDA (la entrada)'}")
rep("if(Math.abs(c.i+c.j-tgt)>1.2)continue;","if(c.i+c.j!==q||c.i>1||c.j>1)continue;")
rep("V1.set(TX11+416,2.4,404);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX11+409,1.5,400)};if(s8bFr){s8bFr.x=TX11+410;s8bFr.z=401;","V1.set(TX11-416,2.4,-404);cam.position.lerp(V1,Math.min(1,dt*1.2));cam.lookAt(TX11-409,1.5,-400)};if(s8bFr){s8bFr.x=TX11-410;s8bFr.z=-401;")
rep("toast('⚡ ¡La SALIDA (esquina noreste, piso 1) se está abriendo!',2.4)","toast('⚡ ¡La cortina de la ENTRADA se está abriendo!',2.4)")
rep("obj('🚪 Baja al PISO 1 y escapa por la SALIDA de la esquina noreste con Coco')","obj('🚪 Baja al PISO 1 y escapa por la ENTRADA con Coco')")
rep("obj('🛗 Ve al PISO 3, a la esquina noreste: pon los fusibles en la puerta de SEGURIDAD')","obj('🛗 Ve al PISO 3: pon los fusibles en la puerta de SEGURIDAD (sigue la flecha)')")
rep("toast('🐒 «¡AYUDA! ¡Estoy en el piso 3, en la esquina noreste!»',1.6)","toast('🐒 «¡AYUDA! ¡Estoy en el piso 3, en SEGURIDAD!»',1.6)")
rep("*(s8b&&trSlow?.35:1)}","*(s8b&&trSlow?.35:1)*(s8b?1.2:1)}")
open(p,'w').write(h)
open('/home/claude/game3.js','w').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
