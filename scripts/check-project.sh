#!/usr/bin/env bash

set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "Vérification de la structure du projet..."

for path in \
  "backend" \
  "frontend" \
  "backend/package.json" \
  "frontend/package.json" \
  "backend/.env.example" \
  "backend/public/reports"
do
  if [ -e "$ROOT_DIR/$path" ]; then
    echo "[OK] $path"
  else
    echo "[ERREUR] $path introuvable"
    exit 1
  fi
done

echo "Vérification terminée avec succès."