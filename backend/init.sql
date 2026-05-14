-- ============================================================
-- init.sql — Base de données TimeToLearn
-- ============================================================

DROP DATABASE IF EXISTS timetolearn;
CREATE DATABASE timetolearn CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE timetolearn;

-- Table des utilisateurs
CREATE TABLE utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  mot_de_passe_hash VARCHAR(255) NOT NULL
);

-- Table des domaines d'études
CREATE TABLE domaines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(150) NOT NULL,
  description TEXT,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  id_utilisateur INT NOT NULL,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id) ON DELETE CASCADE
);

-- Table des tâches liées à un domaine
CREATE TABLE taches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_domaine INT NOT NULL,
  titre VARCHAR(200) NOT NULL,
  description TEXT,
  date_heure DATETIME NOT NULL,       -- date et heure prévue de la tâche
  progression INT DEFAULT 0,          -- de 0 à 100%
  terminee TINYINT(1) DEFAULT 0,      -- 0 = non terminée, 1 = terminée
  FOREIGN KEY (id_domaine) REFERENCES domaines(id) ON DELETE CASCADE
);

-- ============================================================
-- Données d'exemple
-- ============================================================

-- Utilisateur de test (mot de passe en clair : "password123")
INSERT INTO utilisateurs (nom, email, mot_de_passe_hash) VALUES
('Anne', 'anne@example.com', '$2a$10$/oSkdMfxbf8/8q4nqCkO9edqyGi/Kw02CsVQGoRBwq3qnq36LTtO6');

-- Domaines
INSERT INTO domaines (nom, description, id_utilisateur) VALUES
('Mathématiques', 'Algèbre, géométrie, analyse', 1),
('Anglais', 'Vocabulaire, grammaire et expression orale', 1),
('Informatique', 'Algorithmique, bases de données, développement', 1);

-- Tâches (mélange aujourd'hui + ce mois-ci)
INSERT INTO taches (id_domaine, titre, description, date_heure, progression, terminee) VALUES
(1, 'Réviser les fonctions', 'Revoir la définition des fonctions et propriétés', NOW(), 25, 0),
(1, 'Exercices équations', 'Faire les exercices p.45 du manuel', NOW(), 0, 0),
(2, 'Mémoriser vocabulaire', 'Apprendre 20 nouveaux mots', NOW(), 50, 0),
(2, 'Grammaire Present Simple', 'Règles du present simple et continuous', DATE_ADD(NOW(), INTERVAL 3 DAY), 10, 0),
(3, 'Lire le cours SQL', 'Relire le cours sur les jointures', DATE_ADD(NOW(), INTERVAL 5 DAY), 0, 0),
(3, 'Projet React Native', 'Commencer l application mobile', DATE_ADD(NOW(), INTERVAL 7 DAY), 75, 0),
(1, 'Devoir maison maths', 'Rendre le devoir sur les intégrales', DATE_ADD(NOW(), INTERVAL 10 DAY), 100, 1),
(2, 'Présentation orale', 'Préparer 5 minutes en anglais', DATE_ADD(NOW(), INTERVAL 15 DAY), 0, 0);

-- ============================================================
-- Tables pour les quiz
-- ============================================================

-- Un quiz = une session generee sur une notion
CREATE TABLE quiz (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_utilisateur INT NOT NULL,
  notion VARCHAR(300) NOT NULL,
  nombre_questions INT NOT NULL,
  score INT DEFAULT 0,
  total INT DEFAULT 0,
  termine TINYINT(1) DEFAULT 0,
  date_creation DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id) ON DELETE CASCADE
);

-- Les questions d'un quiz (stockees en JSON pour simplicite)
CREATE TABLE quiz_questions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_quiz INT NOT NULL,
  numero INT NOT NULL,                 -- position de la question (1, 2, 3...)
  question TEXT NOT NULL,
  propositions JSON NOT NULL,          -- tableau ["A","B","C","D"]
  bonne_reponse INT NOT NULL,          -- index 0-3
  explication TEXT,
  reponse_utilisateur INT DEFAULT NULL, -- index choisi par l'user (NULL si pas encore repondu)
  FOREIGN KEY (id_quiz) REFERENCES quiz(id) ON DELETE CASCADE
);
