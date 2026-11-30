# Fiche projet — Gestion de stock (chaîne DevOps)

## 1. Architecture

```text
Développeur
    |
    | git push / Pull Request
    v
GitHub
    |
    v
GitHub Actions
    |
    +--> Vérification du projet et tests Jest
    |
    +--> Construction de l'image Docker
    |
    +--> Publication sur GitHub Container Registry (GHCR)
              |
              v
    ghcr.io/samar-jallouli/gestion-stock-api:vX.Y.Z
              |
              v
       Environnement staging
       Docker Compose (port 8080)
              |
              +--> API Express
              |
              +--> MongoDB 7
              |
              v
       scripts/wait-healthy.sh
              |
              v
          /health
```

- **Développement local :** `compose.yaml` lance l'API et MongoDB.
- **Staging :** `compose.staging.yaml` utilise l'image publiée sur GHCR.
- **Persistance :** MongoDB utilise le volume `mongodata-staging`.
- **Réseau :** l'API communique avec MongoDB via le nom du service `db`.
- **Sécurité :** le port MongoDB n'est pas publié sur l'hôte.

## 2. Versions

- **v1.0.0 :** version stable publiée sur GHCR et validée en staging.
- **v1.1.0 :** version volontairement défectueuse, conservée sur la branche `demo/v1.1.0-defectueuse` pour démontrer le rollback. Elle n'a pas été fusionnée dans `main`.

## 3. Déploiement et rollback

1. Publication de l'image Docker versionnée sur GHCR à partir d'un tag Git.
2. Récupération de l'image avec `docker compose pull`.
3. Déploiement en staging avec `docker compose up -d`.
4. Vérification de l'état de santé avec `scripts/wait-healthy.sh`.
5. En cas d'échec, consultation des journaux avec `docker compose logs`.
6. Retour à la version précédente en modifiant `IMAGE_TAG` dans `.env.deploy`, puis redéploiement de l'image existante, sans reconstruction.

## 4. Incident v1.1.0

La version v1.1.0 utilisait `MONGO_URL` au lieu de `MONGO_URI` pour établir la connexion à MongoDB.

L'API ne démarrait donc pas correctement et le contrôle de santé échouait.

Le retour à v1.0.0 a permis de rétablir le service. Le contrôle final a affiché `staging sain` avec un code de sortie 0.

Le compte rendu détaillé est disponible dans `docs/incident-v1.1.0.md`.

## 5. Preuves des pipelines

- **Pipeline vert :** à compléter avec l'URL de l'exécution GitHub Actions réussie.
- **Pipeline rouge :** à compléter avec l'URL de l'exécution GitHub Actions échouée.