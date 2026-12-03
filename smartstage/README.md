# SmartStage - Frontend React

**Amjad RAJI et Riham BANOUR - Bachelor 2IADS**

Le frontend du TP1 est connecté à l'API NestJS/Prisma du TP2.
Consulter le [guide complet](../README.md) pour initialiser MySQL et démarrer l'API.

```powershell
npm install
npm run dev
```

Ouvrir http://localhost:5173. L'API doit fonctionner sur http://localhost:3000.
Le fichier `.env.example` permet de configurer une autre URL.

Recherche par titre, filtre dynamique par ville, compteur de résultats,
réinitialisation et consultation des détails sont conservés.
Les anciennes données de `src/data/stages.js` ne sont plus utilisées.

```powershell
npm run build
npm run preview
```

Pour tester `preview` sur son port 4173 avec l'API, régler `FRONTEND_URL`
sur `http://localhost:4173` dans le `.env` de l'API et redémarrer celle-ci.
