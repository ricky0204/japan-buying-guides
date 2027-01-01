#!/bin/bash
# 種類別写真の残りを作り、できた分から公開する
cd ~/japan-buying-guides/_src || exit 1
PY=$(cat ~/japanese-knife-guide/_src/design/.py); PIL=~/reform-osaka/.venv/bin/python
$PY gen.py prompts.json raw >> gen.log 2>&1 & G=$!
pub(){ $PIL cut.py | grep -q '切り出し 0' && return; node build.js >/dev/null; cd ..; git add -A; git commit -qm "Add product type photos

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" && git push -q; cd _src; }
while kill -0 $G 2>/dev/null; do sleep 300; pub; done; pub
echo "種類別写真 $(ls raw | grep -c '__g.png')/30"; tail -3 gen.log
