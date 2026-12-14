# Kasa

Application web de location d'appartements entre particuliers, réalisée dans le cadre du projet 11 du parcours **Développeur JavaScript React** d'OpenClassrooms.

**Site en ligne :** https://kasa-open-class-room-fougerouse-elo.vercel.app

## Le projet

Kasa est une entreprise de location d'appartements entre particuliers. Son site doit être entièrement refait avec React. Dans ce scénario, je suis développeuse front-end en freelance et je m'occupe de la partie visible du site, à partir de la maquette Figma et des spécifications fournies.

Le back-end n'est pas encore prêt. Les données des 20 logements sont donc dans un fichier JSON (`public/logements.json`), que le site récupère avec `fetch` comme s'il venait d'une API. Plus tard, il suffira de remplacer l'adresse du fichier par celle de la vraie API.

Ce projet m'a permis de travailler :

- le découpage d'une maquette en **composants** React réutilisables, avec des props ;
- la navigation entre les pages avec **React Router** (routes, paramètre `id` dans l'adresse, page 404) ;
- les hooks **`useState`** et **`useEffect`** (carrousel, menus déroulants, chargement des données) ;
- le style avec **Sass** (variables, mixins, une feuille de style par composant, classes BEM) ;
- l'adaptation du site aux écrans mobiles ;
- la mise en ligne du site.

## Aperçu

Page d'accueil :

![Page d'accueil de Kasa](docs/accueil.jpg)

Fiche d'un logement, avec le carrousel et les menus déroulants ouverts :

![Fiche d'un logement](docs/logement.jpg)

Version mobile :

<img src="docs/mobile.jpg" alt="Fiche d'un logement sur mobile" width="300">

## Technologies

- React
- React Router
- Sass
- Vite

## Installation

Il faut avoir [Node.js](https://nodejs.org/) installé.

```bash
npm install
npm run dev
```

Le site s'ouvre ensuite sur http://localhost:5173.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | lance le site en local |
| `npm run build` | crée la version de production dans `dist/` |
| `npm run preview` | affiche la version de production en local |
| `npm run lint` | vérifie le code avec Oxlint |

## Pages

| Adresse | Page |
| --- | --- |
| `/` | Accueil : la liste des logements |
| `/a-propos` | À propos : les valeurs de Kasa |
| `/logement/:id` | Fiche d'un logement |
| toute autre adresse | Page 404 |

Si l'id d'un logement n'existe pas, la fiche redirige vers la page 404.

## Organisation du code

```
public/
└── logements.json  les données des logements
src/
├── assets/       images et icônes
├── components/   Banner, Card, Collapse, Footer, Header, Rating, Slideshow, Tag
├── pages/        Home, About, Logement, NotFound
├── router/       AppRouter (les routes de l'application)
└── styles/       variables, mixins et styles globaux Sass
```

Chaque composant et chaque page a son propre fichier `.scss` à côté du `.jsx`.

## Fonctionnalités

- **Slideshow** : le carrousel de la fiche logement tourne en boucle, avec un fondu enchaîné entre deux photos. Les flèches et le compteur sont masqués quand il n'y a qu'une photo.
- **Collapse** : les menus déroulants sont fermés au chargement et s'ouvrent ou se ferment au clic, avec une animation CSS.
- **Responsive** : le site s'adapte aux écrans mobiles (en dessous de 768px).
- **Chargement des données** : pendant la requête, un message de chargement s'affiche ; si elle échoue, un message d'erreur remplace la liste.

## Mise en ligne

Le site est hébergé sur [Vercel](https://vercel.com) et se met à jour à chaque `git push` sur la branche `main`. Le fichier `vercel.json` renvoie toutes les adresses vers `index.html`, pour que React Router gère les routes : un rafraîchissement sur `/logement/:id` ne donne donc pas d'erreur 404 de l'hébergeur.
