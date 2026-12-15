#!/usr/bin/env bash
# Instala as skills em ~/.claude/skills SEM substituir nenhuma que já exista (Mac/Linux).
# Uso: bash instalar.sh
set -e
origem="$(cd "$(dirname "$0")" && pwd)/skills"
destino="$HOME/.claude/skills"
mkdir -p "$destino"
novas=0; puladas=0
for s in "$origem"/*/; do
  nome="$(basename "$s")"
  if [ -e "$destino/$nome" ]; then puladas=$((puladas+1)); else cp -R "$s" "$destino/$nome"; novas=$((novas+1)); fi
done
echo "Pronto: $novas skills novas instaladas. $puladas você já tinha e ficaram do jeito que estavam."
echo "Feche e abra o Claude Code para ele enxergar as novas."
