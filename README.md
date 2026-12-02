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

## Version hors ligne (v2)

L'app fonctionne maintenant **100 % hors ligne** : les librairies (ZXing, Tesseract, XLSX) et le
modele OCR francais sont embarques dans le depot (`lib/`, `lang/`), et un service worker (`sw.js`)
met tout en cache a la premiere ouverture.

### Mise en ligne
1. Sur GitHub, ouvrir le depot `tri-colis` → **Add file → Upload files**.
2. Deposer `index.html`, `sw.js`, le dossier `lib/` et le dossier `lang/` (garder la structure).
3. Attendre 1-2 minutes que GitHub Pages se mette a jour.

### Installation sur le telephone
1. Ouvrir https://sherilyn-coder.github.io/tri-colis/ **une premiere fois avec du reseau** et
   attendre une dizaine de secondes (le premier chargement telecharge ~20 Mo, une seule fois).
2. iPhone (Safari) : bouton **Partager → Sur l'ecran d'accueil**.
   Android (Chrome) : menu **⋮ → Installer l'application** (ou "Ajouter a l'ecran d'accueil").
3. Ensuite l'app s'ouvre depuis l'icone et fonctionne meme en mode avion.

### Apres une future modification de l'app
Televerser les fichiers modifies, puis dans `sw.js` changer `tri-colis-v2` en `tri-colis-v3`
(etc.) et televerser `sw.js` aussi : cela force la mise a jour sur les telephones.
