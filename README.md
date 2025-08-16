
# Site Clean (Static)

Base propre HTML/CSS/JS — prête pour GitHub Pages. Pas de bouton “2ème cerveau” (volontaire).

## Structure
- `index.html` — Accueil (hero, features, CTA)
- `pages/projects.html` — Projets (cartes)
- `pages/habits.html` — Habitudes (tracker 30 jours, localStorage)
- `styles.css`, `script.js`
- `assets/favicon.png`
- `.nojekyll` — nécessaire pour Pages
- `manifest.webmanifest`

## Déploiement GitHub Pages
1. Crée un nouveau dépôt GitHub (public).
2. **Upload** tout le contenu de ce dossier (ou pousse en `git`).  
3. Paramètres → **Pages** → **Build and deployment** : *Deploy from a branch* → Branche `main` → Dossier `/ (root)`.
4. Attend quelques secondes et visite l’URL fournie par GitHub.

## Raccourcis
- Sur Accueil : appuie sur `g` puis `h` pour ouvrir Habitudes.

## Personnalisation
- Change le nom du site dans la navbar (`Mon Site`).
- Ajoute ton propre contenu dans les cartes de projets.
- Pour ajouter plus d’habitudes par défaut, modifie `habits:list` dans `script.js`.
