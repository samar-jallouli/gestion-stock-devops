# Gestion de stock — Projet DevOps de fin de module

Application MERN de gestion d'inventaire (React, Express, MongoDB), reprise d'un projet existant comme support du projet DevOps de fin de module (DSI L3, ISET).

Le code de l'application n'est pas l'objet du projet : ce dépôt documente la chaîne DevOps construite autour (Git, script de contrôle, Docker, Compose, intégration continue, livraison et retour arrière).

## Structure

- `backend/` : API Express + Mongoose
- `frontend/` : interface React
- `compose.yaml` : l'API et MongoDB, démarrés ensemble
- `scripts/check-project.sh` : contrôle de la structure du projet

## Démarrage

Prérequis : Docker avec Docker Compose.

```bash
docker compose up -d --build
curl http://localhost:3000/health
```

La réponse attendue est `{"status":"ok"}`.

Arrêter la pile en conservant les données : `docker compose down`.

Tout supprimer, données comprises (destructif) : `docker compose down -v`.

## Projet d'origine

Le code de l'application provient du dépôt public :

https://github.com/Mohamed-Amine-Bejaoui/MERN-Gestion-de-stock

Ce dépôt-ci ajoute la chaîne DevOps autour de ce code.