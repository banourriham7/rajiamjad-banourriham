# SmartStage API

API NestJS 11 et Prisma 6 réalisée par Amjad RAJI et Riham BANOUR.
Le [guide principal](../README.md) décrit la base XAMPP et le frontend React.

```powershell
Copy-Item .env.example .env
pnpm.cmd install
pnpm.cmd exec prisma generate
pnpm.cmd run start:dev
```

Si `.env` existe déjà, conserver les paramètres locaux. L'URL doit commencer
par `mysql://` et avoir une seule paire de guillemets. Une copie `.env.before-fix`
éventuelle est locale et ignorée par Git.

```powershell
pnpm.cmd run build
pnpm.cmd run lint:check
pnpm.cmd test --runInBand
pnpm.cmd run test:e2e --runInBand
```

Les tests unitaires ne nécessitent pas MySQL. Les tests e2e vérifient les routes
sur la base locale initialisée par `database/smartstage.sql`, sans modifier les offres.

Routes : `GET /`, `GET /stages`, `GET /stages/:id`.
Les identifiants non entiers renvoient 400 ; une offre absente renvoie 404.

Si `prisma generate` échoue avec EPERM sur Windows, arrêter le serveur NestJS
qui utilise le client Prisma, relancer la génération, puis redémarrer le serveur.
