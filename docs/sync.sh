#!/bin/bash
# Copia o padrão de qualidade (docs/02, o documento-mestre) para a skill e confere toda a documentação.
# uso: bash docs/sync.sh   (de qualquer pasta)
set -e
cd "$(dirname "$0")/.."
cp docs/02-padrao-de-qualidade.md skill/animated-short-studio/references/padrao-de-qualidade.md
python3 docs/doc_check.py
echo "Falta: atualizar o documento do Project claude/padrao-de-qualidade-videos.md com o mesmo conteúdo de docs/02."
