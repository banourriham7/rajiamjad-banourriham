# SmartStage - TP2 NestJS, Prisma et XAMPP

**Auteurs : Amjad RAJI et Riham BANOUR**

Bachelor 2IADS - M117 Architecture Web pour IA - EST Béni Mellal

## Organisation

- `smartstage/` : frontend React du TP1, connecté à l'API.
- `smartstage-api/` : API NestJS 11, TypeScript et Prisma 6.
- `database/smartstage.sql` : création de la base et des deux offres initiales.
- `database/exercices.sql` : requêtes du TP et ajout d'une troisième offre.
- `docs/TP2.md` : réponses aux questions et vérifications.
- `mysql2-demo/` : exercice indépendant, exclu du dépôt par `.gitignore`.

## Prérequis

Node.js **22 LTS**, npm, pnpm 10 et XAMPP avec MySQL/MariaDB.
Les commandes ci-dessous partent de la racine du dossier de travail.
Sous PowerShell, si les scripts npm sont bloqués, utiliser `npm.cmd` et `npx.cmd`.
`npx pnpm@10.34.9` permet d'utiliser pnpm sans installation globale.

## 1. Base de données

Démarrer MySQL et Apache dans XAMPP. Dans <http://localhost/phpmyadmin>,
importer `database/smartstage.sql`. Le script crée la base `smartstage`, la
table `stages` et deux offres. Une réimportation ne duplique pas ces offres
et n'efface aucune donnée.

Pour réaliser l'ajout demandé dans le TP, importer ensuite
`database/exercices.sql`, puis actualiser React : l'offre Stage Backend apparaît.

## 2. API NestJS

```powershell
cd smartstage-api
Copy-Item .env.example .env
npx pnpm@10.34.9 install
npx pnpm@10.34.9 exec prisma generate
npx pnpm@10.34.9 run start:dev
```

Adapter `DATABASE_URL` dans `.env` au port et aux identifiants MySQL locaux.
La configuration d'exemple utilise le compte root sans mot de passe de XAMPP,
uniquement pour le TP local. Le fichier `.env` est ignoré par Git.

Le schéma fourni correspond à la table SQL existante : aucune migration ni
`db push` n'est nécessaire. Pour observer l'introspection sans remplacer le
modèle `Stage` et son `@@map("stages")` :

```powershell
npx pnpm@10.34.9 exec prisma db pull --print
npx pnpm@10.34.9 exec prisma validate
```

Routes :

- <http://localhost:3000/stages> : toutes les offres.
- <http://localhost:3000/stages/1> : une offre.
- `/stages/abc` : HTTP 400 (identifiant non entier).
- `/stages/2147483647` : HTTP 404 si l'offre n'existe pas.

`PORT` vaut 3000 et `FRONTEND_URL` vaut `http://localhost:5173` par défaut.
Prisma ouvre la connexion à la première requête ; le service la ferme à l'arrêt de NestJS.

## 3. Frontend React

Dans un deuxième terminal, depuis la racine :

```powershell
cd smartstage
npm install
npm run dev
```

Ouvrir <http://localhost:5173>. Le port est fixe pour correspondre à CORS.
Le frontend charge les offres et leurs détails depuis l'API ; les villes du
filtre sont calculées à partir des offres reçues. Les données de TP1 conservées
dans `src/data/stages.js` ne sont plus utilisées.

Pour une autre adresse d'API, copier `smartstage/.env.example` vers
`smartstage/.env`, modifier `VITE_API_URL`, puis redémarrer Vite.

## 4. Exercice mysql2 indépendant

Depuis la racine, dans un autre terminal :

```powershell
cd mysql2-demo
npm install
npm start
```

Les paramètres de connexion se trouvent dans `test-sql.js`. Cet exercice
local reste indépendant et ne fait pas partie du dépôt GitHub.

## 5. Vérifications et compilation

```powershell
cd smartstage-api
pnpm.cmd exec prisma validate
pnpm.cmd run build
pnpm.cmd run lint:check
pnpm.cmd test --runInBand
pnpm.cmd run test:e2e --runInBand
cd ../smartstage
npm.cmd run build
npm.cmd run lint
```

Les tests unitaires vérifient les contrôleurs et les services. Les tests e2e
utilisent la base MySQL initialisée et vérifient la liste, les détails et les
réponses HTTP 400/404, sans modifier les offres.

Si `prisma generate` affiche EPERM sur Windows, arrêter le serveur NestJS qui
utilise le client Prisma, générer à nouveau, puis redémarrer le serveur.

## 6. GitHub

Dépôt : [banourriham7/rajiamjad-banourriham](https://github.com/banourriham7/rajiamjad-banourriham).

Pour récupérer le projet sur un autre ordinateur :

```powershell
git clone https://github.com/banourriham7/rajiamjad-banourriham.git
cd rajiamjad-banourriham
```

Suivre ensuite les étapes de configuration ci-dessus. Ne pas recopier un
`.env` existant : il contient les réglages propres à chaque machine.

Le dépôt commun se trouve à la racine, au-dessus de `smartstage/` et
`smartstage-api/`. Les fichiers `.env`, leurs sauvegardes, les dépendances,
les compilations et `mysql2-demo/` sont exclus de Git.

Pour envoyer les prochaines modifications, depuis la racine :

```powershell
git status
git add .
git diff --cached --stat
git commit -m "Mise à jour SmartStage"
git push origin main
```

Le workflow `.github/workflows/ci.yml` compile React et vérifie l'API à chaque
push et pull request : génération Prisma, validation du schéma, lint,
compilation, tests unitaires et tests e2e sur une base MySQL temporaire.
Le mot de passe `root` du workflow est réservé à cette base de test éphémère.

## 7. Remise

Vérifier dans GitHub que le professeur peut accéder au dépôt, puis ajouter
son lien dans le devoir TP2 sur Google Classroom. La remise Classroom
reste une étape distincte de l'envoi du code sur GitHub.
