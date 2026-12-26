# Site de téléchargement BD Plus

Site statique indépendant du panneau d’administration. Le bouton récupère
la configuration publique `bdplus_android_release` de Firebase Remote Config.
Il utilise le lien APK GitHub Releases enregistré dans le Centre de mises à jour.
Aucun secret administrateur ni fichier APK n’est publié avec ce site.

## Préparer une version

1. Construire l’APK signé avec la même clé de signature que les versions précédentes.
2. Créer une release GitHub publique et y joindre l’APK comme asset.
3. Dans le Centre de mises à jour BD Plus, renseigner la version, le build et
   l’URL de l’asset APK (format `https://github.com/OWNER/REPO/releases/download/TAG/FICHIER.apk`).
   Enregistrer la configuration. Le site lira cette version à son prochain rafraîchissement
   de Remote Config, dont le cache peut durer au moins une minute.

## Publier le site avec GitHub Pages

Le workflow `.github/workflows/download-site.yml` publie uniquement le dossier
`download_site`. Si la racine du dépôt est différente de celle de ce projet,
adapter les chemins du workflow. Dans GitHub, ouvrir Settings → Pages → Build and
deployment → Source → GitHub Actions, puis lancer le workflow dans Actions.
Après publication, GitHub affiche l’adresse du site dans le déploiement.
Les modifications du site sur `main` déclenchent ensuite le workflow.

GitHub Pages nécessite un dépôt public avec GitHub Free, ou un forfait compatible
pour un dépôt privé. Un dépôt séparé contenant uniquement ce site et son workflow
évite de rendre public le code de l’application et ses fichiers de configuration.
Dans ce cas placer les fichiers du site dans `download_site/` et le workflow à la
racine du dépôt séparé.

## Aperçu local

Depuis ce dossier, lancer `python -m http.server 8080`, puis ouvrir
`http://localhost:8080`. La récupération de la version nécessite Internet et
un navigateur compatible avec Firebase Remote Config. Si la configuration Firebase
restreint les domaines ou les clés API, autoriser le domaine du site publié pour
les API nécessaires. Aucun téléchargement n’est proposé si le lien est absent
ou invalide.
