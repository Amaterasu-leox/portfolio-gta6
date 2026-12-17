# LEO.VC — Portfolio « Vice City Edition »

Portfolio de développeur back-end Python inspiré de l'ambiance **Vice City / GTA 6** : nuit violette, soleil rétro rayé, grille néon et dégradés de coucher de soleil. Le contenu est mis en scène comme un jeu : la présentation devient une **fiche personnage**, les projets deviennent des **missions**.

Site 100 % statique : **HTML5, CSS3 et JavaScript natif**. Aucune dépendance, aucun framework, aucune étape de build.

🌐 **Site en ligne** : <https://amaterasu-leox.github.io/portfolio-gta6/>

## Sommaire

- [Le concept Vice City](#le-concept-vice-city)
- [Fonctionnalités](#fonctionnalités)
- [Arborescence](#arborescence)
- [Lancer en local](#lancer-en-local)
- [Personnaliser le contenu](#personnaliser-le-contenu)
- [Accessibilité, SEO et performances](#accessibilité-seo-et-performances)
- [Avant la mise en ligne](#avant-la-mise-en-ligne)
- [Crédits](#crédits)

## Le concept Vice City

| Élément | Traduction visuelle |
|---|---|
| Ciel | Dégradé nuit → violet → corail, avec scanlines très discrètes |
| Soleil | Disque rayé or → corail → magenta, avec léger effet de parallaxe |
| Sol | Grille néon magenta en perspective |
| Logo | `LEO.VC` : le `.VC` pulse doucement en néon corail |
| Contenu | « Fiche personnage », « Missions », « Compétences » |

**Palette**

| Couleur | Hex | Usage |
|---|---|---|
| Fond | `#0D0B14` | Arrière-plan |
| Corail | `#FF6B6B` | Accents, lueurs, liens |
| Magenta | `#C850C0` | Bordures, néons, survols |
| Or | `#FFCC70` | Titres, éléments actifs |
| Texte | `#F3EEFF` | Texte principal |
| Texte atténué | `#A89FC0` | Libellés secondaires |

**Typographies** (Google Fonts) : *Bebas Neue* pour les titres d'affiche, *Rajdhani* pour l'interface, *Inter* pour le texte courant.

Toutes les couleurs, rayons et hauteurs récurrents sont des variables CSS déclarées en tête de `style.css` (`:root`).

## Fonctionnalités

### Bilingue FR / EN
- Bouton `FR / EN` dans la barre de navigation ; **français par défaut**.
- Le choix est mémorisé dans `localStorage` (clé `portfolio-lang`).
- Tout est traduit : textes, `alt` du portrait, `aria-label`, `<html lang>`, `<title>` et meta description, indicateur de langue du footer.
- Le dictionnaire se trouve en tête de `main.js` ; le HTML le référence avec `data-i18n`, `data-i18n-alt` et `data-i18n-aria`.

### Navigation
- **Barre fixe** avec lien actif surligné (*scroll spy* : Profil, Missions, Compétences, Contact).
- **Menu mobile** (sous 800 px) : bouton burger animé, panneau déroulant et arrière-plan flouté. Il se ferme au clic sur un lien, sur l'arrière-plan ou à l'extérieur, avec **Échap**, et au passage en desktop.
- **Barre de progression** de lecture dégradée tout en haut.
- Bouton **Retour en haut** qui apparaît après le défilement.
- `scroll-margin-top` sur les sections : la barre fixe ne masque jamais les titres.

### Fiche personnage
- Avatar, alias, bio, et stats (classe, base, arme principale, statut) avec une puce lumineuse sur « Ouvert aux opportunités ».
- **Infobulles** sur Alias, Base et Arme principale : au survol, au focus clavier ou au clic/tap ; **Échap** pour les fermer.
- Bouton d'action rapide vers la section Contact.

### Missions
- **Filtres par technologie** : Tous, Python, FastAPI, MySQL, HTML/CSS/JS. Les cartes se masquent/réapparaissent avec animation, et un compteur annonce le nombre de missions affichées (lecteurs d'écran inclus).
- **Tag d'état** sur chaque carte : *Terminé*, *En cours* ou *Projet encadré*.
- Le bouton « Voir le détail » est ancré en bas de carte : il reste aligné même quand les badges techno passent sur deux lignes.
- **Fenêtre de détails** (`<dialog>` natif) pour chaque projet : contexte, architecture, ce qui a été résolu, liens GitHub. Fermeture par **Échap**, par le bouton ou en cliquant sur le fond ; le focus revient sur la carte d'origine.
- Badge **« Démo live »** (pastille verte) sur les cartes dont le projet est en ligne : à ajouter à la main dans `index.html` (et `demo` dans `PROJECTS` de `main.js`).
- Mobile (< 640 px) : pastille audio (gauche) et bouton « retour en haut » (droite) ne se chevauchent jamais et le bas de page leur réserve de la place.
- États de survol et de focus soignés sur les cartes et les badges.

### Compétences
- Trois catégories de trois outils : **Back-end**, **Front-end**, **Environnement & Outils**. Colonnes égales sur desktop, empilées sur mobile.
- Chaque outil affiche une courte description de son usage (survol, focus ou clic).

### Contact et footer
- Section **Contact** : lien GitHub et bouton de **copie d'e-mail en un clic** avec confirmation « Copié ! / Copied! » (repli automatique si l'API presse-papiers n'est pas disponible).
- **Footer** : raccourcis vers les sections, lien GitHub et indicateur de la langue active.

### Musique d'ambiance
- **Lecteur piloté par `assets/js/fr-playlist.js`** (chargé après `main.js`) : il ne joue **que les fichiers que tu déclares** dans `CHOSEN_TRACKS` (titre, genre, chemin relatif dans `assets/audio/`). **Aucun son par défaut** : tant que la liste est vide, le bouton affiche « Aucune musique choisie » et rien n'est lancé. Bouton **suivant** et titre/genre actifs ; lecture uniquement au clic ou à la touche Espace, enchaînement automatique, piste absente = sautée. Quand ce script est présent, il remplace le lecteur décrit ci-dessous (`initAudio()` s'efface) ; sans lui, ce lecteur d'origine reste actif.
- Bouton **Lancer la musique / Pause** en bas à gauche, traduit FR/EN, avec mini-égaliseur animé pendant la lecture.
- **Jamais de lecture automatique** : le son ne démarre qu'au clic. Le fichier n'est même pas téléchargé avant (`preload="none"`).
- Volume modéré par défaut (**0,25**, constante `AUDIO_VOLUME` dans `main.js`).
- Les sources sont essayées dans l'ordre ; si aucune n'est lisible, le bouton affiche « Audio indisponible — réessayer » et le reste du site continue de fonctionner ; un clic relance le chargement.
- Lecteur d'origine (utilisé seulement si `fr-playlist.js` est absent) : il essaie `assets/audio/flower-in-a-hurricane.mp3` puis `.wav` (*Flower In A Hurricane* de **Justice**, protégé par le droit d'auteur, **ignoré par Git** : à déposer en local ; chemins dans `AUDIO_SOURCES`, `main.js`). Il n'y a plus de boucle de repli : si ces fichiers sont absents, le bouton affiche « Audio indisponible ».

### Raccourcis clavier et easter egg
- **Espace** : lance / met en pause la musique (ignoré si un bouton, un lien ou un champ a le focus, ou si la fenêtre de détails est ouverte ; la page ne défile pas dans ce cas).
- **Échap** : ferme le menu mobile, les infobulles et la fenêtre de détails.
- **Easter egg** : tape `VICECITY` au clavier (hors champ de saisie) pour afficher une notification façon code de triche GTA : « CHEAT ACTIVATED — RESPECT + ». Le code est la constante `CHEAT_CODE` de `initShortcuts()` dans `main.js`.

### Effets visuels
- Parallaxe légère du Hero, scanlines et halo néon, apparition progressive des sections au défilement (*reveal*), favicon SVG aux couleurs de LEO.VC.
- Tous les effets respectent `prefers-reduced-motion: reduce` (voir plus bas).

## Arborescence

```
portfolio-gta6/
├── index.html               # Structure, balises SEO / Open Graph, contenu en français
├── README.md
└── assets/
    ├── css/
    │   └── style.css        # Thème Vice City, composants, responsive, mouvement réduit
    ├── js/
    │   ├── main.js          # Traductions + toutes les interactions (voir ci-dessous)
    │   └── fr-playlist.js   # Playlist d'ambiance du lecteur (pistes, suivant, titre actif)
    ├── audio/
    │   ├── flower-in-a-hurricane.mp3 / .wav   # Morceau de Justice (NON versionné, à ajouter en local)
    │   └── vice-city-night-drive.wav          # Boucle CC0 générée par tools/ : plus utilisée par le lecteur
    └── img/
        ├── favicon.svg                # Logo LEO.VC
        ├── og-image.png               # Aperçu de partage 1200×630
        └── Jason-Duval-Key-Art.webp   # Portrait de la fiche personnage

tools/
└── generate-ambience.js     # Regénère la boucle audio (Node.js, sans dépendance)
```

Le dossier `tools/` n'est utile qu'au développement : le site n'en dépend pas.

**Organisation de `main.js`** : un dictionnaire `translations`, puis une fonction `init…` par fonctionnalité, toutes lancées au `DOMContentLoaded`.

| Fonction | Rôle |
|---|---|
| `setLang()` | Applique la langue à toute la page et la mémorise |
| `initMobileMenu()` | Burger, backdrop, Échap |
| `initScrollSpy()` | Lien actif selon la section visible |
| `initScrollUi()` | Barre de progression, retour en haut, parallaxe |
| `initReveal()` | Apparition au défilement |
| `initTips()` | Infobulles de la fiche et des compétences |
| `initFilters()` / `applyFilter()` | Filtres de missions et compteur |
| `initModal()` / `renderModal()` | Fenêtre de détails des projets |
| `initCopyEmail()` | Copie de l'e-mail |
| `initAudio()` / `setAudioState()` | Bouton de musique d'ambiance (lecture au clic, gestion d'erreur) |

`style.css` est découpé en sections numérotées (variables, base, navigation, Hero, sections, fiche, missions, modale, compétences, contact, footer, responsive).

## Lancer en local

Aucune installation n'est requise. Le site se lance de deux façons.

**1. Ouvrir directement le fichier** : double-clique sur `index.html`. Tout fonctionne ; seule la copie d'e-mail passe par son mécanisme de repli (l'API presse-papiers moderne exige `localhost` ou `https`).

**2. Via un petit serveur HTTP** (recommandé, rendu identique à la production) :

```bash
# Python (Linux, macOS, WSL)
python3 -m http.server 8000

# Python (Windows)
py -m http.server 8000

# ou Node.js
npx serve .
```

Puis ouvre <http://localhost:8000>. Avec VS Code, l'extension *Live Server* convient aussi (clic droit sur `index.html` → *Open with Live Server*).

> Les polices viennent de Google Fonts : sans connexion, le site s'affiche avec les polices de secours du système.

**Vérifier la syntaxe JavaScript** :

```bash
node --check assets/js/main.js
```

## Personnaliser le contenu

| Je veux modifier… | Où |
|---|---|
| Une traduction ou un texte | `translations` dans `main.js` (clés `fr` **et** `en`, gardées identiques) |
| Mon e-mail | `index.html`, section Contact : attribut `data-email` **et** texte affiché |
| Un projet (carte) | `index.html`, section Missions : `data-tech` (filtres), tag d'état, lien GitHub |
| Le détail d'un projet | `PROJECTS` dans `main.js` (nom, techno, liens) + clés `proj.<id>.*` du dictionnaire |
| Une compétence | `index.html`, section Compétences + clé `skill.<id>` du dictionnaire |
| Les couleurs | Variables `:root` dans `style.css` |
| La musique | Déposer le fichier dans `assets/audio/` (s'il est protégé, l'ajouter aussi au `.gitignore`) et adapter `AUDIO_SOURCES` dans `main.js` (garder un chemin **relatif** et respecter la casse du nom de fichier : GitHub Pages y est sensible) |
| Le volume par défaut | `AUDIO_VOLUME` dans `main.js` (0 à 1) |
| La boucle générée | Tempo, accords et mixage dans `tools/generate-ambience.js`, puis `node tools/generate-ambience.js` |
| L'intensité des scanlines / du voile du Hero | `.hero__scan` et `.hero__content::before` dans `style.css` |

Le bouton de langue bascule uniquement entre `fr` et `en`. Pour ajouter une troisième langue, il faut ajouter un objet dans `translations` avec les mêmes clés **et** adapter le bouton (`#lang-toggle`) et son gestionnaire dans `main.js`.

## Accessibilité, SEO et performances

- **Titres** : un seul `h1` (Hero), puis `h2` par section et `h3` pour les éléments ; la fenêtre de détails a son propre `h2`.
- **Contrastes** : les textes de contenu atteignent au moins le niveau WCAG AA (4,5:1) ; la plupart dépassent 7:1 (AAA).
- **Clavier** : anneau de focus doré visible sur tous les éléments interactifs (`:focus-visible` global dans `style.css`), lien d'évitement « Aller au contenu », infobulles accessibles au focus, `Échap` pour le menu, les infobulles et la fenêtre de détails, `Espace` pour la musique.
- **Lecteurs d'écran** : `aria-label` traduits, `aria-expanded` sur le burger, `aria-pressed` sur les filtres, annonce du compteur de filtres et de la copie d'e-mail (`aria-live`).
- **`prefers-reduced-motion: reduce`** : transitions, animations, parallaxe, *reveal* et défilement doux sont désactivés, pseudo-éléments compris.
- **SEO** : meta description, balises Open Graph (`og:title`, `og:description`, `og:type`, `og:url`, `og:image` en URL absolue GitHub Pages, `og:locale`) et `twitter:card`, favicon SVG, `theme-color`.
- **Performances** : aucune dépendance JS, portrait en WebP avec `loading="lazy"`, écouteurs de `scroll` passifs, et mise à jour de la barre de progression et de la parallaxe limitée à une exécution par frame.

## Avant la mise en ligne

- [ ] Vérifier les liens GitHub des missions : le *Full-Stack To-Do App* pointe pour l'instant vers le profil, faute de dépôt public.
- [ ] Relire les textes de contexte, d'architecture et de résolution des modales : ils doivent refléter l'état réel de chaque dépôt.
- [ ] Contrôler les tags d'état des missions (*Terminé*, *En cours*, *Projet encadré*).

## Crédits

- Conception et code : **Léo Baskarane** — [github.com/Amaterasu-leox](https://github.com/Amaterasu-leox)
- Inspiration visuelle : l'univers de *Grand Theft Auto VI* (Rockstar Games). Projet de fan sans lien officiel.
- Le portrait de la fiche personnage est un artwork de *GTA VI* appartenant à Rockstar Games ; il est utilisé ici à titre purement illustratif. Pour une mise en ligne publique, privilégie une image dont tu détiens les droits.
- Musique d'ambiance : *Flower In A Hurricane (feat. Tame Impala, SZA, King Gizzard & the Lizard Wizard) [From GTAVI: Origin]* — © Justice / ayants droit. Fichier non redistribué dans ce dépôt (ignoré par Git) ; usage local à titre illustratif. Pour une mise en ligne publique, vérifie les droits ou utilise une musique libre.
- Polices : [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue), [Rajdhani](https://fonts.google.com/specimen/Rajdhani) et [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts (licence OFL).
