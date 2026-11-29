#!/usr/bin/env bash
# Uso: herramientas/capturar.sh lista.json   → capturas en ../capturas/<nombre>.jpg (se ejecuta en hermes-node, en cola: una tanda a la vez)
set -euo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"; L="$1"; ID="lista_$$_$(date +%s).json"; R='Projects/epi10-referencias'
ssh hermes-node "mkdir -p ~/$R/out"
scp -q "$AQUI/cap.cjs" "hermes-node:$R/cap.cjs"; scp -q "$L" "hermes-node:$R/$ID"
ssh hermes-node "cd ~/$R && flock ~/$R/.cola timeout 1500 node cap.cjs $ID; rm -f $ID"
NOMBRES=$(python3 -c "import json,sys;print(' '.join(i['nombre']+'.jpg' for i in json.load(open(sys.argv[1]))))" "$L")
for n in $NOMBRES; do scp -q "hermes-node:$R/out/$n" "$AQUI/../capturas/$n" 2>/dev/null || echo "sin fichero: $n"; done
