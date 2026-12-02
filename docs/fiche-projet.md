# Fiche projet — Gestion de stock (chaîne DevOps)

Samar Jallouli — DSI L3, ISET — Projet DevOps de fin de module
Dépôt : https://github.com/samar-jallouli/gestion-stock-devops

## 1. Architecture

```text
Poste (WSL) ── git push ──> Pull request GitHub
                                 │
                   GitHub Actions (ci.yml)
                   test : check-project.sh + Jest + rapport (artefact)
                     │ needs: test
           ┌─────────┴──────────┐
     docker-build (PR, main)   publish (tag v*)
     image construite           image publiée
                                 │
             ghcr.io/samar-jallouli/gestion-stock-api:vX.Y.Z
                                 │ docker pull (jamais reconstruite)
        Staging : compose.staging.yaml, port 8080
          api (image publiée, non root, HEALTHCHECK) ──> db (mongo:7)
                                                        volume mongodata-staging
                                 │
                   scripts/wait-healthy.sh ──> GET /health
```

- **Dev** : `docker compose up -d --build` construit l'API et lance MongoDB (port 3000).
- **Réseau** : l'API joint la base par le nom du service `db` ; le port 27017 n'est pas publié.
- **Démarrage ordonné** : l'API attend que `db` soit `healthy` (`depends_on: service_healthy`).

## 2. Version mise en service

- **En service : v1.0.0** — tag annoté sur `main`, image
  `ghcr.io/samar-jallouli/gestion-stock-api:v1.0.0`, staging sain (`/health` → 200).
- v1.1.0 : version volontairement défectueuse (branche `demo/v1.1.0-defectueuse`,
  non fusionnée), utilisée pour démontrer le retour arrière.

## 3. Déroulé du retour arrière (incident v1.1.0)

| Heure | Action | Résultat |
|---|---|---|
| 21:16:50 | `IMAGE_TAG=v1.1.0` → `docker compose pull` → `up -d` | conteneur démarré |
| 21:17 → 21:18 | `./scripts/wait-healthy.sh` | 12 échecs → « staging non sain », code 1 |
| 21:18 | `docker compose logs --tail=50 api` | 1re erreur : `uri parameter to openUri() must be a string, got "undefined"` |
| 21:19 | `IMAGE_TAG=v1.0.0` dans `.env.deploy` → `up -d` | image déjà publiée, aucune reconstruction |
| 21:20:22 | `./scripts/wait-healthy.sh` | « staging sain », code 0 |

- **Cause** : `index.js` lisait `MONGO_URL` au lieu de `MONGO_URI`. La CI était verte,
  car les tests ne démarrent pas la connexion à MongoDB.
- **Indisponibilité** : environ 3 min 30 s.
- **Détail** : `docs/incident-v1.1.0.md`.

## 4. Preuves des pipelines

- Réussi (PR #7) : https://github.com/samar-jallouli/gestion-stock-devops/actions/runs/46487100360
- En échec (PR #6, test cassé volontairement) : https://github.com/samar-jallouli/gestion-stock-devops/actions/runs/46462848419