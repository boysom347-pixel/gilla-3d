#!/bin/bash
# Construye las 4 versiones: Claude principal, Claude Braulio (troll), GitHub Braulio (index.html) y GitHub /juego
set -e
cd /home/claude
cp backup-antes-weaver.html /mnt/user-data/outputs/monstruo-monos-juego.html
for p in 113 114 115 116 117 118 119 120 122 125 127 128 129 131 132 133 134 135 136 137; do python3 patch$p.py; done
node --check game2.js
python3 patch121.py && python3 patch123.py && node --check game3.js
python3 patch124.py && python3 patch126.py && python3 patch130.py
ls -la /mnt/user-data/outputs/monstruo-monos-juego.html /mnt/user-data/outputs/GILLA-3D.html
