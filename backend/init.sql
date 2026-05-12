DROP DATABASE IF EXISTS timetolearn;
CREATE DATABASE timetolearn CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE timetolearn;

CREATE TABLE utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  mot_de_passe_hash VARCHAR(255) NOT NULL
);

CREATE TABLE domaines (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(150) NOT NULL,
  description TEXT,
  id_utilisateur INT NOT NULL,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id) ON DELETE CASCADE
);

CREATE TABLE notions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(200) NOT NULL,
  contenu TEXT,
  id_domaine INT NOT NULL,
  FOREIGN KEY (id_domaine) REFERENCES domaines(id) ON DELETE CASCADE
);

CREATE TABLE evenements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(200) NOT NULL,
  date_heure DATETIME NOT NULL,
  type VARCHAR(100),
  id_utilisateur INT NOT NULL,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id) ON DELETE CASCADE
);

CREATE TABLE revisions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(200) NOT NULL,
  date_prevue DATE NOT NULL,
  progression INT DEFAULT 0,
  id_utilisateur INT NOT NULL,
  id_domaine INT,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id) ON DELETE CASCADE,
  FOREIGN KEY (id_domaine) REFERENCES domaines(id) ON DELETE SET NULL
);

CREATE TABLE quiz (
  id INT AUTO_INCREMENT PRIMARY KEY,
  titre VARCHAR(200) NOT NULL,
  questions TEXT NOT NULL,
  score INT DEFAULT 0,
  id_utilisateur INT NOT NULL,
  id_domaine INT,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id) ON DELETE CASCADE,
  FOREIGN KEY (id_domaine) REFERENCES domaines(id) ON DELETE SET NULL
);

INSERT INTO utilisateurs (nom, email, mot_de_passe_hash) VALUES
('Anne', 'anne@example.com', '$2a$10$/oSkdMfxbf8/8q4nqCkO9edqyGi/Kw02CsVQGoRBwq3qnq36LTtO6');

INSERT INTO domaines (nom, description, id_utilisateur) VALUES
('Maths', 'Révisions de maths et formules importantes', 1),
('Anglais', 'Vocabulaire, grammaire et expression orale', 1);

INSERT INTO notions (titre, contenu, id_domaine) VALUES
('Fonctions', 'Comprendre les fonctions, les variables et leurs définitions.', 1),
('Équations', 'Résoudre des équations simples et des inéquations.', 1),
('Vocabulaire de base', 'Apprendre les mots clés pour écrire et parler en anglais.', 2),
('Temps du présent', 'Utiliser le present simple et present continuous.', 2);

INSERT INTO evenements (titre, date_heure, type, id_utilisateur) VALUES
('Révision Maths', '2026-05-11 17:00:00', 'Cours', 1),
('Quiz Anglais', '2026-05-12 10:00:00', 'Examen', 1);

INSERT INTO revisions (titre, date_prevue, progression, id_utilisateur, id_domaine) VALUES
('Réviser les fonctions', '2026-05-13', 25, 1, 1),
('Mémoriser le vocabulaire', '2026-05-14', 10, 1, 2);

INSERT INTO quiz (titre, questions, score, id_utilisateur, id_domaine) VALUES
('Quiz Maths',
 '[{"id":1,"question":"Quel est le nom de la notion présentée ?","answer":"Fonctions"},{"id":2,"question":"Quel est le nom de la notion présentée ?","answer":"Équations"}]',
 0, 1, 1);
