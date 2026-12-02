# Tri Colis Grasse

Page web pour trier les colis FedEx et TNT par zone de tournée (0501 à 0508), en scannant l'étiquette avec la caméra du téléphone. Elle fonctionne sans compte et sans serveur.

- Les codes-barres et le texte de l'étiquette sont lus dans le téléphone. Rien n'est envoyé ailleurs.
- La zone vient des limites des secteurs FRO (zones d'ancrage, relevées le 02/12/2026), croisées avec la Base Adresse Nationale.
- Les corrections, le tri du jour et la liste FRO importée restent sur le téléphone.

## Mise en ligne avec GitHub Pages

1. Sur github.com, crée un dépôt public (bouton « New »), nommé par exemple `tri-colis`.
2. Dans le dépôt, clique sur « Add file », puis « Upload files ». Dépose ces fichiers : `index.html`, `manifest.webmanifest`, `icon.svg`, `icon-180.png` et `icon-512.png`. Valide avec « Commit changes ».
3. Va dans « Settings », puis « Pages ». Dans « Branch », choisis `main` et le dossier `/ (root)`, puis « Save ».
4. Au bout d'une à deux minutes, la page est en ligne à l'adresse `https://<ton-identifiant>.github.io/tri-colis/`.

Pour la mettre à jour, dépose la nouvelle version de `index.html` de la même façon.
