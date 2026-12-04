# Équinoxe Évasion

Site vitrine d'Équinoxe Évasion : randonnées équestres et aventures nature.

Application monopage **Angular 20** (composants standalone) stylée avec **Tailwind CSS 3**, accompagnée d'un petit serveur **Express** optionnel pour l'envoi d'e-mails.

## Prérequis

| Outil | Version | Remarque |
|---|---|---|
| [Node.js](https://nodejs.org/) | `^20.19`, `^22.12` ou `>=24` | Exigé par Angular 20. Une version LTS récente est recommandée. |
| [pnpm](https://pnpm.io/) | `10.x` | Gestionnaire de paquets du projet (version fixée par `packageManager` dans `package.json`). |
| Git | récent | Pour cloner le dépôt. |

Vérifier les versions installées :

```bash
node -v
pnpm -v
```

### Installer pnpm

Avec Corepack, fourni avec Node.js (sous Windows, à lancer depuis un terminal administrateur si Node est installé dans `Program Files`) :

```bash
corepack enable
```

Ou, sans droits administrateur :

```bash
npm install -g pnpm@10
```

> L'Angular CLI n'a pas besoin d'être installé globalement : il est fourni par les dépendances du projet et s'utilise via `pnpm ng …`.

## Installation

```bash
git clone <url-du-depot> equinoxe-evasion
cd equinoxe-evasion
pnpm install
```

pnpm 10 n'exécute que les scripts d'installation explicitement autorisés. Ceux nécessaires à Angular (`esbuild`, `lmdb`, `msgpackr-extract`, `@parcel/watcher`) sont déjà déclarés dans `pnpm.onlyBuiltDependencies` de `package.json`.

## Développement

```bash
pnpm start
```

Le site est servi sur <http://localhost:4200/> et se recharge automatiquement à chaque modification.

## Scripts disponibles

| Commande | Description |
|---|---|
| `pnpm start` | Serveur de développement (`ng serve`) sur le port 4200 |
| `pnpm build` | Build de production dans `dist/equinoxe-evasion/browser/` |
| `pnpm watch` | Build de développement en mode surveillance |
| `pnpm test` | Tests unitaires avec Karma et Jasmine (nécessite Chrome) |
| `pnpm ng <commande>` | Toute autre commande Angular CLI, par ex. `pnpm ng generate component nom` |

## Contenu de développement et de production

Les contenus modifiables (activités, calendrier des sorties, coordonnées, réseaux sociaux, FAQ, tarifs, témoignages, chiffres clés) sont des fichiers JSON dans `src/content/`, modifiables à la main ou via l'interface `/admin` :

| Fichier | Contenu |
|---|---|
| `src/content/randonnees.json` | Sorties du calendrier (les sorties passées sont masquées automatiquement) |
| `src/content/activites.json` | Cartes de la section « Les aventures » |
| `src/content/site.json` | Coordonnées, réseaux sociaux, FAQ, tarifs, témoignages, badges, chiffres clés |

Ils sont chargés par `src/app/data/` :

| Fichier | Utilisé par | Contenu |
|---|---|---|
| `site-data.ts` | `pnpm build` (production) | Lit les fichiers JSON : informations réelles uniquement |
| `site-data.development.ts` | `pnpm start` (développement) | Données factices pour tester le rendu (activités réelles, sorties factices datées par rapport à aujourd'hui) |

Le typage est vérifié au build : un JSON mal formé fait échouer la CI, et la version en ligne n'est pas remplacée.

Le remplacement est fait par `fileReplacements` dans `angular.json` : les données factices ne sont jamais incluses dans le build de production. Une liste vide ou une valeur `null` masque l'élément sur le site (par exemple, sans témoignages, tarifs ou FAQ, la section et ses liens de navigation disparaissent).

## Déploiement

### Image Docker

Chaque push sur `main` déclenche le workflow `.github/workflows/docker.yml`, qui construit l'image (amd64) et la publie sur Docker Hub sous `nicolasrichard44/equinoxe-evasion:latest`. Il faut les secrets `DOCKER_USERNAME` et `DOCKER_PASSWORD` dans le dépôt GitHub.

L'image est multi-étapes : Node 22 + pnpm pour le build, puis nginx Alpine qui sert le site sur le port **3000** (config dans `docker/`, avec les mêmes en-têtes de sécurité et règles de cache que `netlify.toml`).

Pour construire l'image en local : `docker build -t equinoxe-evasion .` puis `docker run -p 3000:3000 equinoxe-evasion`.

### Netlify

`netlify.toml` configure un déploiement Netlify : build avec pnpm, redirection de toutes les URL vers `index.html` (application monopage), en-têtes de sécurité (CSP, HSTS, `X-Frame-Options`…) et cache longue durée des fichiers versionnés.

Si un domaine externe est ajouté (service de formulaire, images, statistiques…), il doit être autorisé dans la `Content-Security-Policy`, sinon le navigateur le bloque.

Les polices (Lora pour les titres, Caveat Brush pour les accents manuscrits, Lato pour le texte) sont auto-hébergées via Fontsource : aucun appel à Google Fonts.

## Serveur Express (optionnel)

Le dossier `server/` contient un serveur Express qui expose `POST /api/contact` (envoi SMTP via Nodemailer, vérification reCAPTCHA v3, limitation à 5 envois par 15 minutes) et sert le build Angular en production.

> Il n'est pas utilisé par le formulaire actuel, qui passe par FormSubmit.

### Installation

```bash
cd server
pnpm install
cp .env.example .env
```

Renseigner ensuite `server/.env` (identifiants SMTP, adresse de destination, clé secrète reCAPTCHA). Ce fichier est ignoré par Git : ne jamais commiter de secrets.

### Lancement

```bash
pnpm dev     # redémarre automatiquement à chaque modification
pnpm start   # lancement simple
```

Le serveur écoute sur le port `3000` (variable `PORT`). En développement, `ng serve` redirige les appels `/api` vers ce port grâce à `proxy.conf.json`.

En production (`NODE_ENV=production`), le serveur sert aussi les fichiers de `dist/equinoxe-evasion/browser/` : lancer `pnpm build` à la racine au préalable.

## Structure du projet

```
├── public/                 Fichiers statiques (favicons, robots.txt, sitemap, image de partage, images/photos/)
│   └── admin/              Interface d'administration (Sveltia CMS)
├── server/                 Serveur Express optionnel (API /api/contact)
├── src/
│   ├── content/            Contenu modifiable (JSON, édité via /admin)
│   ├── app/
│   │   ├── components/     Sections du site (accueil, activités, présentation, gîte, galerie, tarifs, FAQ, contact…)
│   │   ├── pages/home/     Page d'accueil (chargée en lazy loading)
│   │   ├── data/           Chargement et typage du contenu (réel en prod, factice en dev)
│   │   ├── shared/         Directives partagées (animation d'apparition au scroll)
│   │   ├── app.config.ts   Configuration de l'application
│   │   └── app.routes.ts   Routes
│   ├── index.html
│   ├── main.ts
│   └── styles.css          Styles globaux et directives Tailwind
├── angular.json
├── tailwind.config.js
└── proxy.conf.json         Proxy /api → localhost:3000 pour ng serve
```

## Ressources

- [Documentation Angular](https://angular.dev/)
- [Référence de l'Angular CLI](https://angular.dev/tools/cli)
- [Documentation Tailwind CSS v3](https://v3.tailwindcss.com/docs)
- [Documentation pnpm](https://pnpm.io/fr/motivation)
