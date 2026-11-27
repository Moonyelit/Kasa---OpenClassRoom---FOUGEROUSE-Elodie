# Kasa

Application web de location d'appartements entre particuliers, réalisée dans le cadre du projet 11 du parcours **Développeur JavaScript React** d'OpenClassrooms.

Le site reprend la maquette Figma fournie, en version ordinateur et mobile. Les données des 20 logements viennent d'un fichier JSON (`src/data/logements.json`), en attendant le back-end.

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
src/
├── assets/       images et icônes
├── components/   Banner, Card, Collapse, Footer, Header, Rating, Slideshow, Tag
├── data/         logements.json
├── pages/        Home, About, Logement, NotFound
├── router/       AppRouter (les routes de l'application)
└── styles/       variables, mixins et styles globaux Sass
```

Chaque composant et chaque page a son propre fichier `.scss` à côté du `.jsx`.

## Fonctionnalités

- **Slideshow** : le carrousel de la fiche logement tourne en boucle. Les flèches et le compteur sont masqués quand il n'y a qu'une photo.
- **Collapse** : les menus déroulants sont fermés au chargement et s'ouvrent ou se ferment au clic, avec une animation CSS.
- **Responsive** : le site s'adapte aux écrans mobiles (en dessous de 768px).
