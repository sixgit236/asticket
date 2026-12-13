CREATE DATABASE IF NOT EXISTS as_ticket
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE as_ticket;

CREATE TABLE utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  mot_de_passe VARCHAR(255) NOT NULL,
  role ENUM('client', 'admin') NOT NULL DEFAULT 'client',
  date_inscription TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(60) NOT NULL
);

CREATE TABLE evenements (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_categorie INT NOT NULL,
  titre VARCHAR(150) NOT NULL,
  description TEXT,
  lieu VARCHAR(150) NOT NULL,
  ville VARCHAR(80) NOT NULL,
  date_evenement DATETIME NOT NULL,
  prix DECIMAL(10,2) NOT NULL,
  places_total INT NOT NULL,
  places_disponibles INT NOT NULL,
  image VARCHAR(255),
  FOREIGN KEY (id_categorie) REFERENCES categories(id)
);

CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_utilisateur INT NOT NULL,
  id_evenement INT NOT NULL,
  quantite INT NOT NULL,
  prix_total DECIMAL(10,2) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  statut ENUM('confirmee', 'annulee') NOT NULL DEFAULT 'confirmee',
  date_reservation TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (id_utilisateur) REFERENCES utilisateurs(id),
  FOREIGN KEY (id_evenement) REFERENCES evenements(id)
);

INSERT INTO categories (nom) VALUES
  ('Concert'),
  ('Sport'),
  ('Théâtre'),
  ('Conférence'),
  ('Exposition');