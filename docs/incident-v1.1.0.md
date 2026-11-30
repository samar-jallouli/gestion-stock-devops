# Compte rendu d'incident — mise en service de v1.1.0 (staging)

1. **Ce qui s'est passé :** la version v1.1.0 a été mise en service en staging à 21:16:50. L'API n'a pas démarré correctement et `/health` ne répondait plus.

2. **Détection :** le script `scripts/wait-healthy.sh` a échoué après 12 tentatives. La première erreur utile dans les journaux était : `The uri parameter to openUri() must be a string, got "undefined"`.

3. **Action corrective :** retour à la version v1.0.0 en modifiant `IMAGE_TAG` dans `.env.deploy`, puis récupération et redéploiement de l'image publiée sur GHCR, sans reconstruire l'image.

4. **Durée :** de 21:16:50 à 21:20:22, soit 3 minutes et 32 secondes entre le début du déploiement défectueux et le redémarrage de la version stable. Le health check a ensuite confirmé le rétablissement du service.

5. **Prévention :** l'application utilisait `MONGO_URL` au lieu de `MONGO_URI`. Les tests existants ne vérifiaient pas le démarrage réel de l'API avec MongoDB. Il faudrait ajouter une validation de la variable `MONGO_URI` au démarrage et un test d'intégration avec Docker Compose dans la CI avant la publication de l'image.