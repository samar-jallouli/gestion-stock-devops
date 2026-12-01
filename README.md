# Gestion de stock — Projet DevOps de fin de module

Application MERN de gestion d'inventaire (React, Express et MongoDB), utilisée comme support du projet DevOps de fin de module (DSI L3, ISET).

L'objectif est de mettre en place une chaîne DevOps autour de cette application : contrôle du code, tests, construction et publication d'une image Docker, déploiement et rollback.

## 1. Démarrer le projet

Prérequis : Docker et Docker Compose.

```bash
docker compose up -d --build
```

Vérifier l'API :

```bash
curl http://localhost:3000/health
```

Réponse attendue :

```json
{"status":"ok"}
```

## 2. Structure du dépôt

- `backend/` : API Express, connexion MongoDB, Dockerfile et tests Jest.
- `frontend/` : interface React.
- `scripts/check-project.sh` : contrôle du dépôt.
- `scripts/wait-healthy.sh` : vérification de la santé après déploiement.
- `compose.yaml` : environnement local.
- `compose.staging.yaml` : environnement staging basé sur l'image publiée.
- `.github/workflows/ci.yml` : pipeline GitHub Actions.

## 3. Chaîne DevOps

Le pipeline GitHub Actions assure les contrôles et tests, construit l'image Docker et publie les versions taguées sur GitHub Container Registry (GHCR).

Image publiée :

`ghcr.io/samar-jallouli/gestion-stock-api`

Les versions sont identifiées par des tags, par exemple `v1.0.0`.

## 4. Déploiement en staging

Créer les fichiers de configuration locaux :

```bash
printf 'MONGO_URI=mongodb://db:27017/gestion_stock\nJWT_SECRET=valeur-fictive\n' > .env.staging
printf 'IMAGE_TAG=v1.0.0\n' > .env.deploy
```

Récupérer et démarrer l'image :

```bash
docker compose --env-file .env.deploy -f compose.staging.yaml pull
docker compose --env-file .env.deploy -f compose.staging.yaml up -d
```

Vérifier le service :

```bash
./scripts/wait-healthy.sh
```

L'API de staging est accessible sur le port `8080`.

## 5. Retour arrière (rollback)

En cas d'échec d'une nouvelle version :

1. Modifier `IMAGE_TAG` dans `.env.deploy` pour sélectionner la version stable précédente.
2. Récupérer l'image avec `docker compose pull`.
3. Relancer les services avec `docker compose up -d`.
4. Exécuter `./scripts/wait-healthy.sh` pour confirmer le rétablissement.

Le rollback utilise une image déjà publiée : aucune reconstruction n'est nécessaire.

## 6. Documentation

- [`docs/fiche-projet.md`](docs/fiche-projet.md) : architecture, versions et déroulement du rollback.
- [`docs/incident-v1.1.0.md`](docs/incident-v1.1.0.md) : compte rendu de l'incident v1.1.0.

## 7. Projet d'origine

Le code de l'application est issu du dépôt :

https://github.com/Mohamed-Amine-Bejaoui/MERN-Gestion-de-stock

Ce dépôt ajoute la chaîne DevOps autour de l'application.