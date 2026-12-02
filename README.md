# Portfolio — Kevin Diakité

Portfolio personnel d'ingénieur Data & IA, en style **Apple iOS** : typographie
système (SF Pro), cartes groupées, widgets colorés, feuilles modales et mode
clair / sombre automatique.

Site statique **sans framework ni build** : HTML, CSS et JavaScript natifs.

**En ligne : https://kevsastroboy.github.io/**

![Aperçu du portfolio](assets/img/og.jpg)

## Lancer le site

```bash
open index.html
```

Ou avec un serveur local (recommandé pour tester la copie d'email) :

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Déploiement actuel

- Site : https://kevsastroboy.github.io/
- Dépôt : https://github.com/KevsAstroboy/KevsAstroboy.github.io
- Chaque `git push` sur `main` republie automatiquement le site via GitHub Pages.

## Déployer ailleurs

Le dossier est prêt à être déposé tel quel.

- **Netlify** : glisser-déposer le dossier sur https://app.netlify.com/drop
- **Vercel** : `vercel` à la racine (aucune configuration nécessaire)
- **GitHub Pages** : pousser le contenu sur la branche `gh-pages`
- **Cloudflare Pages / S3 / tout hébergeur statique** : envoyer le dossier

Pense à mettre à jour `og:image` et les URL si le site change de domaine.

## Direction artistique

- Police : **SF Pro** via la pile système Apple (`-apple-system`,
  `BlinkMacSystemFont`), avec repli Segoe UI / Helvetica. Aucun chargement de
  police externe.
- Fond groupé iOS, cartes blanches, séparateurs d'un demi-pixel, ombres discrètes.
- Accent **bleu iOS** (`#007aff`), tuiles widgets bleu / vert / violet / orange.
- Barre de navigation en verre (`backdrop-filter`), contrôle segmenté FR/EN,
  boutons arrondis, feuilles modales avec poignée sur mobile.
- Mode sombre automatique via `prefers-color-scheme` (`#000`, cartes `#1c1c1e`).

## Structure

```
.
├── index.html              # contenu complet (FR par défaut)
├── assets
│   ├── css/style.css       # design system, light/dark, responsive
│   ├── js/main.js          # interactions + traductions FR/EN + modales
│   ├── cv/                 # 5 versions du CV (PDF)
│   └── img/
│       ├── favicon.svg     # icône style app iOS
│       └── og.jpg          # image de partage
└── README.md
```

## Modifier le contenu

1. **Textes et sections** : dans `index.html`. Chaque texte traduisible porte un
   attribut `data-i18n="clé"`.
2. **Traductions** : objets `fr` et `en` dans `assets/js/main.js`. Toute nouvelle
   clé doit exister dans les deux objets.
3. **Projets** : la carte est dans `index.html` ; le contenu de la feuille modale
   est dans l'objet `projects` de `main.js`.
4. **CV** : remplacer les PDF dans `assets/cv/` en conservant les noms de fichiers.
5. **Couleurs, rayons, ombres** : variables CSS en haut de `assets/css/style.css`
   (`--blue`, `--blue-bg`, `--card`, `--separator`, `--r-card`, etc.). Le mode
   sombre se règle dans le bloc `@media (prefers-color-scheme: dark)`.

## Fonctionnalités

- Hero avec widgets de résultats (R², diagnostic, endpoints, paiements)
- Navigation en verre, section active au scroll, menu plein écran sur mobile
- Cartes projet cliquables et feuilles modales accessibles (`<dialog>`)
- Bilingue FR / EN avec mémorisation du choix (`localStorage`)
- Copie d'email avec toast, liens CV, LinkedIn, GitHub, téléphone
- Mode clair / sombre automatique, responsive, focus visible, skip link
- Animations discrètes et respect de `prefers-reduced-motion`

## Notes

- Aucune dépendance npm n'est nécessaire pour le site en production.
- En l'absence de réseau, seules les polices changent (repli système) : le site
  reste entièrement fonctionnel.
- `og.jpg` est une capture de la page d'accueil utilisée pour les aperçus de
  partage.
