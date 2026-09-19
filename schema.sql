-- Shadow Files — MySQL schema for XAMPP
-- Import this via phpMyAdmin (or `mysql -u root < schema.sql`) before using the PHP API.

CREATE DATABASE IF NOT EXISTS shadow_files
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE shadow_files;

-- ---- Investigator (detectives / players) ----
CREATE TABLE IF NOT EXISTS Investigator (
  investigator_id INT AUTO_INCREMENT PRIMARY KEY,
  name            VARCHAR(100) NOT NULL,
  password        VARCHAR(255) NOT NULL,
  cases_solved    INT NOT NULL DEFAULT 0,
  UNIQUE KEY uniq_name (name)
) ENGINE=InnoDB;

-- ---- Cases (static reference list used by /globalStats & page4) ----
CREATE TABLE IF NOT EXISTS cases (
  id    INT PRIMARY KEY,
  title VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

INSERT INTO cases (id, title) VALUES
  (1, 'The Ember Lounge Arson'),
  (2, 'The Vanished Wife'),
  (3, 'The Jewelry Store Heist'),
  (4, 'Wrongly Accused'),
  (5, 'The Abandoned Asylum Files'),
  (6, 'The Car Wash Auto Theft')
ON DUPLICATE KEY UPDATE title = VALUES(title);

-- ---- Solved cases (join table: who solved what) ----
CREATE TABLE IF NOT EXISTS solved_cases (
  investigator_id INT NOT NULL,
  case_id         INT NOT NULL,
  solved_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (investigator_id, case_id),
  FOREIGN KEY (investigator_id) REFERENCES Investigator(investigator_id) ON DELETE CASCADE,
  FOREIGN KEY (case_id) REFERENCES cases(id) ON DELETE CASCADE
) ENGINE=InnoDB;
