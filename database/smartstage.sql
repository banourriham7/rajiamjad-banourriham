-- Importer dans phpMyAdmin. Ce script conserve les donnees existantes.
SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS smartstage CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE smartstage;

CREATE TABLE IF NOT EXISTS stages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(150) NOT NULL,
  entreprise VARCHAR(100) NOT NULL,
  ville VARCHAR(100) NOT NULL,
  domaine VARCHAR(100) NOT NULL,
  duree VARCHAR(50) NOT NULL,
  description TEXT NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

INSERT INTO stages (titre, entreprise, ville, domaine, duree, description)
SELECT 'Stage React', 'WebTech', 'Casablanca', 'Développement Web', '3 mois', 'Frontend React'
WHERE NOT EXISTS (SELECT 1 FROM stages WHERE titre = 'Stage React' AND entreprise = 'WebTech');

INSERT INTO stages (titre, entreprise, ville, domaine, duree, description)
SELECT 'Stage Data Science', 'DataLab', 'Rabat', 'Intelligence Artificielle', '4 mois', 'Analyse de données'
WHERE NOT EXISTS (SELECT 1 FROM stages WHERE titre = 'Stage Data Science' AND entreprise = 'DataLab');
