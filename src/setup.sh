#!/bin/bash
# Copia el código a /home/claude para poder construir GILLA 3D (las rutas de los patches son absolutas)
set -e
D=$(cd "$(dirname "$0")" && pwd)
mkdir -p /home/claude/t7 /mnt/user-data/outputs
cp "$D"/backup-antes-weaver.html "$D"/test.js "$D"/patch*.py /home/claude/
cp "$D"/t7/*.js /home/claude/t7/
R=$(cd "$D/.." && pwd); [ "$R" = /home/claude/gilla-3d ] || ln -sfn "$R" /home/claude/gilla-3d
echo "Listo. Ahora: cd /home/claude && bash gilla-3d/src/build.sh"
