# Réponses aux questions du TP2

## SQL et structure des résultats

```sql
SELECT * FROM stages;
SELECT * FROM stages WHERE id = 1;
SELECT * FROM stages WHERE ville = 'Rabat';
```

Chaque ligne représente une offre. Les colonnes sont `id`, `titre`,
`entreprise`, `ville`, `domaine`, `duree` et `description`. `id` est la clé
primaire auto-incrémentée. La requête sur Rabat retourne initialement
Stage Data Science chez DataLab.

## SQL natif, mysql2 et ORM

Avec mysql2, le développeur écrit le SQL dans `pool.query(...)` ; mysql2
l'envoie au serveur et restitue les lignes sous forme d'objets JavaScript.
La fonction `getStages()` encapsule la requête et renvoie une promesse.

Avec Prisma, le développeur appelle des méthodes typées du client généré.
Prisma construit et exécute le SQL. Une table correspond à un modèle, une
colonne à une propriété et une ligne à un objet. `@@map("stages")` relie le
modèle `Stage` à la table existante `stages` ; le client utilise `prisma.stage`.

```ts
await prisma.stage.findMany(); // SELECT * FROM stages
await prisma.stage.findUnique({ where: { id: 1 } });
await prisma.stage.findMany({ where: { ville: 'Rabat' } });
```

## Module, Controller, Service et Prisma

`StagesModule` regroupe le contrôleur et le service et est importé dans
`AppModule`. Le contrôleur reçoit les requêtes HTTP, extrait et valide les
paramètres, puis délègue au service. Le service contient les opérations d'accès
aux données et gère le cycle de vie du client Prisma. Prisma communique avec
MySQL/MariaDB.

Le chemin d'une requête est : React `fetch` → Controller → Service → Prisma
→ MySQL, puis les données reviennent en JSON jusqu'à React.

`ParseIntPipe` transforme le paramètre de route en nombre entier et renvoie
une erreur HTTP 400 si la conversion échoue. Si `findUnique` renvoie `null`,
le contrôleur lève `NotFoundException` et répond HTTP 404. Le service React
traduit ce statut 404 en `null` pour afficher « Cette offre est introuvable. ».
Les autres erreurs provoquent le message d'erreur de chargement.

CORS autorise le frontend `http://localhost:5173` à lire l'API sur le port 3000.
Il ne remplace pas un mécanisme d'authentification.

## Vérifications manuelles

1. Importer le SQL, démarrer l'API, puis React : les deux offres initiales sont visibles.
2. Rechercher `REACT`, puis filtrer par Rabat : aucun résultat.
3. Réinitialiser : les deux offres réapparaissent.
4. Ouvrir les détails : la description provient de l'API.
5. Importer `database/exercices.sql` et actualiser : Stage Backend apparaît,
   et Béni Mellal devient disponible dans le filtre.
6. Consulter `/stages/abc` (400) et un identifiant absent (404).
7. Arrêter l'API et actualiser React : le message d'erreur s'affiche.


## Vérifications après correction

Le projet conserve la structure NestJS recréée pendant le TP.
Les corrections portent sur les guillemets de `DATABASE_URL`, le chargement
de `.env`, la dépendance `dotenv`, le fournisseur manquant dans le test du
contrôleur, la configuration CommonJS et le formatage TypeScript.

Les vérifications locales couvrent la compilation React et NestJS, les tests
unitaires, les tests HTTP sur XAMPP et les contrôles de lint. La vérification
visuelle reste à effectuer. Node.js 26.13.1 est installé sur cette machine ;
Node.js 22 est configuré pour le workflow GitHub et recommandé par le TP.

Le dépôt utilise une racine commune, avec des exemples `.env.example` et
un workflow GitHub Actions. La remise Classroom reste à effectuer.
