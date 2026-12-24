# Código fuente de GILLA 3D (para seguir en otro chat)

**Para Claude en un chat nuevo:** este es el código con el que se construye el juego.

1. Clona el repo `boysom347-pixel/gilla-3d` en `/home/claude/gilla-3d`.
2. `bash /home/claude/gilla-3d/src/setup.sh` copia todo a `/home/claude` (los patches usan rutas absolutas).
3. Edita los archivos de `/home/claude/t7/*.js` (cada capítulo/sistema es un archivo).
4. `bash /home/claude/gilla-3d/src/build.sh` construye las versiones.
5. Copia los cambios de vuelta a `gilla-3d/src/` y haz push. Para subir a GitHub: `git stash; git fetch origin; git rebase origin/main; git stash pop; git add -A; git commit; git push`.

## Qué es cada cosa
- `backup-antes-weaver.html`: el juego base. Los `patch113…129.py` le meten los archivos de `t7/`.
- `patch121.py` + `patch123.py`: versión de Braulio (troll + mod menú del creador).
- `patch124.py`: escribe `index.html` (Braulio, GitHub). `patch126.py`: escribe `juego/index.html` (juego completo, GitHub).
- `t7/s8c.js`: Temporada 8 cap. 3 "El cumpleaños de Kiko" (chapPick 65). `t7/vr.js` + `t7/vrbody.js`: modo VR (Meta Quest).
- `t7/s8d.js` + `patch129.py`: Temporada 8 cap. 4 "Sangre negra" (chapPick 66): laboratorio, El Derrame, Coco jefe, 2 finales, punto de control antes del jefe.
- `t7/drl.js` + `patch130.py`: canción "Drill Chase Theme" (GILLA UST) de todo el cap. 4 de la T8; solo va en `juego/` (GitHub) porque en Claude no cabe.
- `t7/fb.js`: multijugador con Firebase (proyecto gilla-3d-cd766). `t7/mp.js`, `t7/mp2.js`: sincronización.
- `test.js`: simulador en Node (`PRE="..." CAP65=1 SIMT=60 node test.js`). `BOTF=src/bot-s8d.js SIMT=420 node test.js mono lives` juega solo todo el cap. 4 de la T8 (`PRE="globalThis.__CH=1"` para el otro final).

## Artifacts en Claude (públicos)
- Principal: a0f12c82-54c1-44ed-9cc4-fdc67ad3c051 · Braulio: a618f220-9182-4f28-a016-be6c6e2c9463
- El juego en Claude ya está casi en el límite de 32 MiB: los capítulos nuevos van solo en GitHub.

## Ideas pendientes (del usuario)
- T8 cap. 4: HECHO. Al final la sangre negra se junta sola y dice «último mono»: queda abierto para el cap. 5 (el usuario todavía no elige la idea).
- Diario de Kiko: quizá agregar "Día 40: Ya no me importa…" (preguntado, sin respuesta).

## Capítulo 5 (hecho en el chat viejo)
- `t7/s8e.js` + `patch131.py`: T8 cap. 5 "Los verdaderos" (chapPick 67, TX14=38000). Parte escondida del laboratorio: la computadora revela que el Nico y el Lucho traidores eran COPIAS; 4 copias con sangre negra; grabación de Coco activa el PROTOCOLO ESPEJO y la sangre negra hace TU COPIA (jefe con furia); rompes 3 cápsulas y liberas a los verdaderos Nico, Lucho y Kiko; recuerdos del cap. 1 con los modelos viejos (musMod('A')) y filtro sepia. Final: "en el charco negro de tu copia algo se movió" → cap. 6.
- Tamaño: la versión de Braulio en Claude quedó a ~14 KB del límite de 32 MiB; ya no cabe nada más en Claude.
- Modelos: `patch127.py` ahora guarda dos monos: `mkCharPOld` (serio, Temporadas 1-7) y `mkCharPCute` (tierno, Temporada 8). `mkCute()` elige por capítulo (chapPick 63-69 o flags s8a…s8e); `mkCuteF=true/false` lo fuerza (las copias del cap. 5 usan el serio).
- `t7/s8f.js` + `patch132.py`: T8 cap. 7 "La fogata" (chapPick 68, TX15=42000). SOLO GitHub (en Claude ya no cabe: NO republicar los artifacts de Claude con esta versión). Campamento, juntar 5 leñas, fogata, Kiko se confiesa; respuesta con botones Sí/No, opción secreta 😈 "Te odio" (aparece si le aventaste pastel en el cap. 3 o ya lo terminaste) y cuadro para escribir (palabras clave en `s8fClassify`); luego gotas de sangre negra (`mkBlob`), Kiko pelea contigo. 4 finales (s8_7a..d). AHORA el cap. 7 es chapPick 69.

- `t7/s8g.js` + `patch133.py`: T8 cap. 6 "Lo que salió del charco" (chapPick 68). SOLO GitHub. Reusa el laboratorio del cap. 5 (`s8eBuild`, `s8eOK`, `s8eNext`): EL CHARCO (`mkCharco`, sangre negra con las caras de las copias) persigue; 🔦 luz de Lucho (botón de acción, cada 6 s) lo aturde; Nico abre 2 puertas (7 s y 10 s); se escapa por la entrada; el Charco se divide en gotas que se van al bosque (de ahí salen las gotas del cap. 7).
- `t7/s8h.js` + `patch134.py`: T8 cap. 8 "Lo gigante del norte" (chapPick 70, TX16=46000). SOLO GitHub. Rastro de gotas en el bosque (emboscada, luz de Lucho), la presa con embalse de sangre negra, LA MADRE (`mkMadre`, escala 13), cruzar la cortina esquivando tentazos (círculos rojos), amanecer: le teme al sol; diario del Doctor: el CORAZÓN está en una cueva bajo el laboratorio. Kiko según el final del cap. 7 (`localStorage mm_kiko7`: yes/friend/no/hate/gone; 'gone' = Kiko malo mira desde la torre). Plan: cap. 9 'El origen' (cueva, Kiko malo junto al corazón, le contestas con cuadro de texto; atrapa a Nico) y cap. 10 'Amanecer' (presa al amanecer, perdonar o acabar con Kiko, destruir el corazón: la sangre negra se acaba PARA SIEMPRE).
- `t7/s8j.js` + `patch135.py`: T8 cap. 9 "El origen" (chapPick 71, TX17=50000). SOLO GitHub. Túnel con 2 oleadas de gotas; caverna con el CORAZÓN que late. Si Kiko se fue (mm_kiko7='gone'): Kiko malo te dice «¿Ahora sí vienes por mí? Llegaste tarde.» y le contestas (botones 🙏 Perdón / 💗 Vine por ti / 😈 Te odio / 😐 o texto, `s8jClassify`; se guarda en mm_kiko9): perdón = duda y pelea menos (hp 90), vine por ti = hp 75 y se le cae la sangre negra, te odio = hp 140 y más rápido. Kiko huye por un charco a la presa (NO se lleva a nadie; Nico fue la Sombra en la T1). Si Kiko está en el equipo: pelea contra El Guardián (luz y luego golpes). El corazón no se rompe: está conectado con la Madre → cap. 10 al amanecer en la presa, perdonar o acabar con Kiko, y la sangre negra se acaba PARA SIEMPRE.
- `t7/s8k.js` + `patch136.py`: T8 cap. 10 "Amanecer" (GRAN FINAL, chapPick 72). SOLO GitHub. Usa la presa del cap. 8 y la cueva del cap. 9. Prender 3 reflectores → aguantar 2:10 hasta el amanecer (tentazos, oleadas, Last Monk Standing); si Kiko se fue, aparece a la mitad: pelea y luego ⚖ Perdonarlo (se le cae la sangre negra y ayuda) o 💀 Acabar con él (cae al embalse); al salir el sol, apuntar los 3 reflectores al ojo → la Madre explota; en la cueva, 12 golpes al corazón → toda la sangre negra se seca PARA SIEMPRE; epílogo viendo el amanecer. FIN DE LA TEMPORADA 8. También `s8cFxUpd`: las chispas de s8cSpark ya se mueven y desaparecen fuera del cap. 3.
- TEMPORADA 9 "LA CIUDAD DE LOS MONOS" (otro protagonista): `t7/s9a.js` + `patch137.py` = cap. 1 "La ciudad escondida" (chapPick 73, TX18=54000). SOLO GitHub. TODOS los monos tienen piernas: usan `mkVRBody` (en `vrbody.js` ahora hay `mkVRBody(col,sock,{serious:true,mean:true})` con cara seria). Tu mono = cuerpo tierno con el color y las medias del menú VR (`vrCol()`, `vrSock()`, blancas si no hay); los demás serios; 3 bullies se burlan de las medias (sin insultos feos). Abuela (las medias se las tejió; el abuelo preguntó qué había bajo las calles y "se fue de viaje"), alcalde con sombrero de copa y la regla "nadie sale después de las 10", desaparecidos (Pepe), de noche ojos amarillos en la coladera frente a tu casa. Temporada nueva en el menú: ['🏙 TEMPORADA 9 · LA CIUDAD DE LOS MONOS',[73]].
