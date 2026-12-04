#!/bin/bash
# usage: tests/jitter-why.sh <lang> <name> — where the first change in a stillness passage happens (crop coordinates)
set -e
cd "$(dirname "$0")/.."
. scripts/env.sh
lang=$1; name=$2; read -r _ t0 x y w h _ < <(grep "^$name " tests/jitter-$lang.txt)
i=$(awk 'NR>1 && $0!=p {print NR-1; exit} {p=$0}' build/review/jitter-$lang/$name.md5)
[ -z "$i" ] && { echo "$name: all identical"; exit; }
F=build/$lang-why; rm -rf $F && cp -a build/$lang $F && rm -rf $F/out $F/.om && echo "window.LANG = '$lang'; window.NO_TWINKLE = true; window.FREEZE_BG = true;" > $F/lang.js
a=$(python3 -c "print(f'{(round($t0*30)+$i-1)/30:.4f}')"); b=$(python3 -c "print(f'{(round($t0*30)+$i)/30:.4f}')")
$OM still $F --at "$a,$b" >/dev/null
fs=($(ls $F/index-*s.png | sort -t- -k2 -g))
ffmpeg -v error -y -i ${fs[0]} -vf crop=$w:$h:$x:$y /tmp/ph-a.png; ffmpeg -v error -y -i ${fs[1]} -vf crop=$w:$h:$x:$y /tmp/ph-b.png
echo "$lang $name frames $a -> $b: $(python3 tests/diffbox.py /tmp/ph-a.png /tmp/ph-b.png) (crop origin $x,$y)"
rm -rf $F /tmp/ph-a.png /tmp/ph-b.png
