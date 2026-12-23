/* ---------- ✨ MENÚ NUEVO ---------- */
var nmOn=true;try{nmOn=localStorage.getItem('mm_menu')!=='old'}catch(e){}
var nmC={},nmEF='all';
function nmCSS(){if($('nmCss'))return;const st=document.createElement('style');st.id='nmCss';st.textContent=`
#menu{overflow-y:auto;justify-content:flex-start}#menu>*{flex-shrink:0}#menu>:first-child{margin-top:auto}#menu>:last-child{margin-bottom:auto}#menu.nmHid{opacity:0!important;pointer-events:none!important}
#nm{position:absolute;inset:0;z-index:6;display:none;overflow-y:auto;pointer-events:auto;touch-action:pan-y;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;background:radial-gradient(ellipse at 50% 0%,#24361c 0%,#0d140c 45%,#050705 100%);color:#fff;font-family:system-ui,sans-serif}
#nm .nmW{max-width:540px;margin:0 auto;padding:18px 14px 30px;display:flex;flex-direction:column;gap:12px}
#nm .nmLogo{text-align:center;padding:6px 0 2px}#nm .nmLogo b{display:block;font-size:30px;letter-spacing:1px;color:#ff3b3b;text-shadow:0 0 18px rgba(255,40,40,.55),0 3px 0 #3a0000}#nm .nmLogo span{font-size:12px;opacity:.6}
#nm .nmCard{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:12px}
#nm .nmT{font-weight:800;font-size:18px;margin-bottom:6px;color:#ffd45a}#nm .nmTx{white-space:pre-line;font-size:14px;line-height:1.45;max-height:38vh;overflow:auto;opacity:.92}
#nm .nmH{font-size:11px;letter-spacing:2px;opacity:.55;margin:4px 2px -4px;font-weight:800}
#nm button.nb{width:100%;border:0;border-radius:14px;color:#fff;font:700 15px system-ui;padding:13px 10px;cursor:pointer;background:#2a3140;box-shadow:0 3px 0 rgba(0,0,0,.45);text-align:center;line-height:1.25}
#nm button.nb:active{transform:translateY(2px);box-shadow:0 1px 0 rgba(0,0,0,.45)}
#nm button.big{font-size:20px;padding:17px;background:linear-gradient(#3fbf3a,#2a8f27)}
#nm .g2{display:grid;grid-template-columns:1fr 1fr;gap:9px}#nm .row{display:flex;gap:9px}#nm .row>*{flex:1}
#nm button.nb small{display:block;font-weight:500;font-size:11px;opacity:.75;margin-top:3px}
#nm button.nb.cA{background:linear-gradient(#3a5fb0,#294686)}#nm button.nb.cB{background:linear-gradient(#7a3fb0,#5a2b86)}#nm button.nb.cC{background:linear-gradient(#1f8fb0,#156a86)}#nm button.nb.cD{background:linear-gradient(#b0703a,#865228)}#nm button.nb.cE{background:linear-gradient(#b03a3a,#862828)}#nm button.nb.cF{background:linear-gradient(#b09a2a,#86741c)}#nm button.nb.cG{background:linear-gradient(#3a4a5a,#28343f)}
#nm .bar{height:10px;background:rgba(255,255,255,.12);border-radius:6px;overflow:hidden;margin:6px 0 2px}#nm .bar i{display:block;height:100%;background:linear-gradient(90deg,#ffd45a,#ff8a2a)}
#nm .en{display:flex;gap:8px;padding:7px 4px;border-bottom:1px solid rgba(255,255,255,.07);font-size:13px;align-items:flex-start}#nm .en b{font-size:14px}#nm .en.lk{opacity:.55}
#nm .tabs{display:flex;gap:6px}#nm .tabs button{flex:1;border:0;border-radius:10px;padding:8px;color:#fff;background:#2a3140;font:700 12px system-ui}#nm .tabs button.on{background:#ffd45a;color:#222}
#nm .cr{font-size:11px;opacity:.6;line-height:1.5;white-space:pre-line}
`;document.head.appendChild(st)}
function nmDragScroll(el){if(!el||el.nmDS||!el.addEventListener)return;el.nmDS=1;let y0=null,s0=0,ly=0,lt=0,v=0,raf=0;
el.addEventListener('touchstart',e=>{if(e.touches.length!==1)return;cancelAnimationFrame(raf);y0=ly=e.touches[0].clientY;s0=el.scrollTop;lt=performance.now();v=0},{passive:true});
el.addEventListener('touchmove',e=>{if(y0===null)return;const y=e.touches[0].clientY,dy=y-y0;if(Math.abs(dy)>5){if(e.cancelable)e.preventDefault();el.scrollTop=s0-dy;const now=performance.now();v=(ly-y)/Math.max(1,now-lt);ly=y;lt=now}},{passive:false});
el.addEventListener('touchend',()=>{if(y0===null)return;y0=null;let vv=v*16;const step=()=>{if(Math.abs(vv)<.5)return;el.scrollTop+=vv;vv*=.94;raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)},{passive:true})}
function nmClick(id){const b=$(id);if(b&&b.onclick)b.onclick();else if(b&&b.click)b.click()}
function nmBuild(){if($('nm'))return;nmCSS();const d=document.createElement('div');d.id='nm';
d.innerHTML=`<div class="nmW" id="nmHome">
<div class="nmLogo"><b>🦍 GILLA 3D 👹</b><span>Monstruo vs monos · juego de fans de GILLA</span></div>
<div class="nmCard" id="nmMsg" style="display:none"><div class="nmT" id="nmMt"></div><div class="nmTx" id="nmMs"></div></div>
<button class="nb big" id="nmPlay">▶ Jugar</button>
<div class="row"><button class="nb cA" id="nmCap">📖 Capítulo<small id="nmCapN"></small></button><button class="nb cG" id="nmNext" style="flex:0 0 76px">⏭<small>siguiente</small></button></div>
<div class="nmH">MODOS DE JUEGO</div>
<div class="g2"><button class="nb cC" id="nmDS">💦 Don't Splash<small>no toques el agua</small></button><button class="nb cB" id="nmGod">🌍 El Creador<small>Dios de los monos</small></button>
<button class="nb cE" id="nmMon">😈 <span id="nmMonT">Ser el monstruo</span><small id="nmMonS">final alternativo</small></button><button class="nb cD" id="nmPick">👹 Monstruo<small id="nmPickN"></small></button></div>
<div class="nmH">EXTRAS</div>
<div class="g2"><button class="nb cF" id="nmEnd">🏆 Finales<small id="nmEndN"></small></button><button class="nb cA" id="nmCos">👕 Cosméticos<small>viste a tu mono</small></button>
<button class="nb cG" id="nmObs">🔭 Observatorio<small>todos los modelos</small></button><button class="nb cG" id="nmOpt">⚙ Opciones<small>modelos, sonido, cámara</small></button></div>
<div class="nmCard" id="nmOptP" style="display:none"><div class="nmT">⚙ Opciones</div><div style="display:flex;flex-direction:column;gap:8px">
<button class="nb cG" id="nmMdl"></button><button class="nb cG" id="nmSnd"></button><button class="nb cG" id="nmPov"></button><button class="nb cG" id="nmHow">❓ Cómo jugar</button><button class="nb cE" id="nmOld">🗂 Usar el menú viejo</button></div></div>
<div class="nmCard" id="nmHowP" style="display:none"><div class="nmT">❓ Cómo jugar</div><div class="nmTx">Joystick (izquierda): moverte
Arrastra la pantalla: mirar
Botón rojo (derecha): usar botones
Teclado: WASD, flechas y E
Botones verde y azul: esquivar (Q) y bloquear (R).
Hay ductos en las paredes para esconderte.
En Don't Splash: botón ⬆ SALTAR o la barra espaciadora.</div></div>
<button class="nb cG" id="nmCrB" style="font-size:12px;padding:9px">📜 Créditos</button><div class="nmCard cr" id="nmCr" style="display:none"></div>
</div>
<div class="nmW" id="nmEndP" style="display:none"><div class="nmLogo"><b style="font-size:24px;color:#ffd45a;text-shadow:0 0 14px rgba(255,200,60,.5)">🏆 FINALES</b><span id="nmEndC"></span></div>
<div class="bar"><i id="nmEndBar" style="width:0"></i></div><div class="tabs"><button data-f="all" class="on">Todos</button><button data-f="got">✅ Tengo</button><button data-f="miss">🔒 Me faltan</button></div>
<div class="nmCard" id="nmEndL" style="padding:4px 8px"></div><button class="nb big" id="nmEndX" style="background:linear-gradient(#3a5fb0,#294686)">⬅ Volver</button></div>`;
const host=$('menu').parentNode||document.body;host.appendChild(d);nmDragScroll(d);nmDragScroll($('menu'));nmDragScroll($('ms'));
const on=(id,f)=>{const e=$(id);if(e)e.addEventListener('click',f)};
on('nmPlay',()=>nmClick('mb'));on('nmCap',()=>nmClick('mbL'));on('nmNext',()=>nmClick('mb5'));on('nmDS',()=>{try{startDS()}catch(e){}});on('nmGod',()=>nmClick('mbG'));on('nmMon',()=>nmClick('mb2'));on('nmPick',()=>nmClick('mb4'));
on('nmCos',()=>{try{startCos()}catch(e){}});on('nmObs',()=>nmClick('mbO'));on('nmEnd',()=>nmEnds(true));on('nmEndX',()=>nmEnds(false));
on('nmOpt',()=>{const p=$('nmOptP');p.style.display=p.style.display==='none'?'block':'none'});on('nmHow',()=>{const p=$('nmHowP');p.style.display=p.style.display==='none'?'block':'none'});
on('nmMdl',()=>{try{mkSetOn(!mkOn)}catch(e){}});on('nmSnd',()=>nmClick('snd'));on('nmPov',()=>nmClick('pov'));on('nmOld',()=>nmSet(false));
on('nmCrB',()=>{const p=$('nmCr');if(p.style.display==='none'){const L=[];$('menu').querySelectorAll('div').forEach(x=>{if(/CC BY/.test(x.textContent||''))L.push(x.textContent)});p.textContent=(L.join('\n').replace(/ · /g,'\n'))+'\n\nJuego de fans en 3D inspirado en GILLA / Gorilla Tag (no es el juego oficial).';p.style.display='block'}else p.style.display='none'});
if(d.querySelectorAll)d.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>{nmEF=b.dataset.f;d.querySelectorAll('.tabs button').forEach(x=>{if(x===b)x.classList.add('on');else x.classList.remove('on')});nmEndList()}));
// botón en el menú viejo para volver al nuevo
const ob=document.createElement('button');ob.id='mbNM';ob.textContent='✨ Usar el menú nuevo';ob.style.cssText='background:linear-gradient(#3fbf3a,#2a8f27)';ob.onclick=()=>nmSet(true);const m3=$('mb3');if(m3&&m3.parentNode)m3.parentNode.insertBefore(ob,m3.nextSibling);else $('menu').appendChild(ob)}
function nmSet(v){nmOn=v;try{localStorage.setItem('mm_menu',v?'new':'old')}catch(e){}nmC={};if(!v){$('nm').style.display='none';$('menu').classList.remove('nmHid')}}
function nmEnds(show){$('nmHome').style.display=show?'none':'flex';$('nmEndP').style.display=show?'flex':'none';if(show){nmEndList();$('nm').scrollTop=0}}
function nmEndList(){if(typeof ENDINGS==='undefined')return;const G=ENDINGS.filter(e=>got.includes(e.id)).length;$('nmEndC').textContent=G+' de '+ENDINGS.length+' finales';$('nmEndBar').style.width=(100*G/ENDINGS.length).toFixed(1)+'%';
const L=ENDINGS.filter(e=>nmEF==='all'||(nmEF==='got')===got.includes(e.id));const esc=s=>String(s||'').replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]);
$('nmEndL').innerHTML=L.length?L.map(e=>got.includes(e.id)?'<div class="en"><span>✅</span><div><b>'+esc(e.name)+'</b><br>'+esc(e.desc)+'</div></div>':'<div class="en lk"><span>🔒</span><div><b>???</b><br>'+esc(e.hint)+'</div></div>').join(''):'<div class="en">'+(nmEF==='miss'?'🎉 ¡Ya tienes todos los finales!':'Todavía no tienes finales.')+'</div>'}
function nmSet2(id,v,html){if(nmC[id]===v)return;nmC[id]=v;const e=$(id);if(!e)return;if(html)e.innerHTML=v;else e.textContent=v}
function nmSync(){const m=$('menu');if(!m)return;if(!$('nm'))nmBuild();const vis=m.style.display!=='none';const show=nmOn&&vis;const N=$('nm');
if(nmC.show!==show){nmC.show=show;N.style.display=show?'block':'none';if(nmOn)m.classList.add('nmHid');else m.classList.remove('nmHid');if(show){nmEnds(false);N.scrollTop=0}}
if(!nmOn)return;if(!show)return;
const mt=$('mt').textContent,ms=$('ms').textContent,home=(mt==='GILLA 3D'||mt==='MONSTRUO vs MONOS')&&/Eres el último mono/.test(ms);
if(nmC.home!==home){nmC.home=home;$('nmMsg').style.display=home?'none':'block'}if(!home){nmSet2('nmMt',mt);nmSet2('nmMs',ms)}
nmSet2('nmPlay','▶ '+($('mb').textContent||'Jugar'));const c5=($('mb5').textContent||'').replace(/^📖\s*/,'');nmSet2('nmCapN',c5);
const m2=$('mb2').textContent||'';nmSet2('nmMonT',/mono/.test(m2)&&!/monstruo/.test(m2)?'Jugar como mono':'Ser el monstruo');nmSet2('nmMonS',/mono/.test(m2)&&!/monstruo/.test(m2)?'volver a ser el mono':'final alternativo');
nmSet2('nmPickN',($('mb4').textContent||'').replace(/^👹\s*Monstruo:\s*/,''));
if(typeof ENDINGS!=='undefined')nmSet2('nmEndN',ENDINGS.filter(e=>got.includes(e.id)).length+' / '+ENDINGS.length);
nmSet2('nmMdl',(typeof mkOn==='undefined'||mkOn)?'🎨 Modelos: GILLA ✓ (toca para clásicos)':'🎨 Modelos: clásicos (toca para GILLA)');nmSet2('nmSnd',$('snd').textContent||'🔊 Sonido');nmSet2('nmPov',$('pov').textContent||'Cámara')}
