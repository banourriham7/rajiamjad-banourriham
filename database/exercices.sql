USE smartstage;
SELECT * FROM stages;
SELECT * FROM stages WHERE id = 1;
SELECT * FROM stages WHERE ville = 'Rabat';

-- Offre supplementaire demandee dans le TP : importer puis actualiser React.
INSERT INTO stages (titre, entreprise, ville, domaine, duree, description)
SELECT 'Stage Backend', 'SoftSolutions', 'Béni Mellal', 'Développement Web', '2 mois', 'Concevoir des API REST avec NestJS et Prisma.'
WHERE NOT EXISTS (SELECT 1 FROM stages WHERE titre = 'Stage Backend' AND entreprise = 'SoftSolutions');
