-- =====================================================
-- Football Performance Analyzer - Clean Init Script
-- =====================================================

DROP DATABASE IF EXISTS football_db;
CREATE DATABASE football_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE football_db;

-- =====================================================
-- TEAMS
-- =====================================================
CREATE TABLE teams (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team_name VARCHAR(100) NOT NULL,
  stadium_name VARCHAR(120),
  stadium_capacity INT DEFAULT 0,
  stadium_fill_rate DECIMAL(5,2) DEFAULT 0,
  total_team_value DECIMAL(14,2) DEFAULT 0,
  total_salary_expense DECIMAL(14,2) DEFAULT 0,
  budget DECIMAL(14,2) DEFAULT 0,
  budget_gap DECIMAL(14,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- PLAYERS
-- =====================================================
CREATE TABLE players (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT NOT NULL,
  position ENUM('GK','DF','MF','FW') NOT NULL,
  rating DECIMAL(5,2) DEFAULT 0,
  salary DECIMAL(10,2) DEFAULT 0,
  injury_count INT DEFAULT 0,
  missed_matches INT DEFAULT 0,
  team_id INT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_players_team
    FOREIGN KEY (team_id) REFERENCES teams(id)
    ON DELETE SET NULL
);

-- =====================================================
-- PLAYER STATS
-- =====================================================
CREATE TABLE player_stats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  player_id INT NOT NULL,
  season VARCHAR(20) NOT NULL,
  matches_played INT DEFAULT 0,
  goals INT DEFAULT 0,
  assists INT DEFAULT 0,
  avg_rating DECIMAL(4,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_stats_player
    FOREIGN KEY (player_id) REFERENCES players(id)
    ON DELETE CASCADE
);

-- =====================================================
-- METRICS
-- =====================================================
CREATE TABLE metrics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  player_id INT NOT NULL,
  consistency_score DECIMAL(5,2) DEFAULT 0,
  injury_risk DECIMAL(5,2) DEFAULT 0,
  contribution_score DECIMAL(5,2) DEFAULT 0,
  market_value DECIMAL(12,2) DEFAULT 0,
  CONSTRAINT fk_metrics_player
    FOREIGN KEY (player_id) REFERENCES players(id)
    ON DELETE CASCADE
);

-- =====================================================
-- TEAM STATS
-- =====================================================
CREATE TABLE team_stats (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team_id INT NOT NULL,
  average_age DECIMAL(5,2) DEFAULT 0,
  average_rating DECIMAL(5,2) DEFAULT 0,
  total_salary DECIMAL(14,2) DEFAULT 0,
  total_market_value DECIMAL(14,2) DEFAULT 0,
  total_goals INT DEFAULT 0,
  total_assists INT DEFAULT 0,
  total_cards_yellow INT DEFAULT 0,
  total_cards_red INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_team_stats_team
    FOREIGN KEY (team_id) REFERENCES teams(id)
    ON DELETE CASCADE
);

-- =====================================================
-- SQUAD
-- =====================================================
CREATE TABLE squad (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team_id INT NOT NULL,
  player_id INT NOT NULL,
  position ENUM('GK','DF','MF','FW') NOT NULL,
  role ENUM('first_eleven','substitute','reserve') NOT NULL,
  match_fitness DECIMAL(5,2) DEFAULT 0,
  added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_squad_team
    FOREIGN KEY (team_id) REFERENCES teams(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_squad_player
    FOREIGN KEY (player_id) REFERENCES players(id)
    ON DELETE CASCADE
);

-- =====================================================
-- USERS
-- =====================================================
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  manager_name VARCHAR(100) NOT NULL,
  team_preference VARCHAR(100) NOT NULL,
  theme_color VARCHAR(20) DEFAULT '#3b82f6',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =====================================================
-- FIXTURES
-- =====================================================
CREATE TABLE fixtures (
  id INT AUTO_INCREMENT PRIMARY KEY,
  team_id INT NOT NULL,
  opponent VARCHAR(120) NOT NULL,
  match_date DATE NOT NULL,
  home_or_away ENUM('home','away') NOT NULL,
  status ENUM('played','upcoming','cancelled') NOT NULL,
  result ENUM('win','draw','loss'),
  week INT DEFAULT 0,
  stadium VARCHAR(120),
  CONSTRAINT fk_fixtures_team
    FOREIGN KEY (team_id) REFERENCES teams(id)
    ON DELETE CASCADE
);

-- =====================================================
-- MATCHES
-- =====================================================
CREATE TABLE matches (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fixture_id INT NOT NULL,
  goals_for INT DEFAULT 0,
  goals_against INT DEFAULT 0,
  points INT DEFAULT 0,
  possession DECIMAL(5,2) DEFAULT 0,
  shots INT DEFAULT 0,
  shots_on_target INT DEFAULT 0,
  yellow_cards INT DEFAULT 0,
  red_cards INT DEFAULT 0,
  pass_accuracy DECIMAL(5,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_matches_fixture
    FOREIGN KEY (fixture_id) REFERENCES fixtures(id)
    ON DELETE CASCADE
);

-- =====================================================
-- MATCH LINEUPS
-- =====================================================
CREATE TABLE match_lineups (
  id INT AUTO_INCREMENT PRIMARY KEY,
  match_id INT NOT NULL,
  player_id INT NOT NULL,
  position ENUM('GK','DF','MF','FW') NOT NULL,
  minutes_played INT DEFAULT 0,
  rating DECIMAL(4,2) DEFAULT 0,
  goals INT DEFAULT 0,
  assists INT DEFAULT 0,
  cards_yellow INT DEFAULT 0,
  cards_red INT DEFAULT 0,
  CONSTRAINT fk_lineups_match
    FOREIGN KEY (match_id) REFERENCES matches(id)
    ON DELETE CASCADE,
  CONSTRAINT fk_lineups_player
    FOREIGN KEY (player_id) REFERENCES players(id)
    ON DELETE CASCADE
);

-- =====================================================
-- SEED DATA
-- =====================================================
INSERT INTO teams (team_name, stadium_name, stadium_capacity, stadium_fill_rate,
                   total_team_value, total_salary_expense, budget, budget_gap)
VALUES
('Smart Football Squad', 'SFS Arena', 30000, 75.0, 55000000, 12500000, 15000000, 2500000);

INSERT INTO players (name, age, position, rating, salary, injury_count, missed_matches, team_id) VALUES
('Ali Demir', 28, 'FW', 86, 3200000, 1, 3, 1),
('Mehmet Kaya', 24, 'MF', 82, 2400000, 0, 0, 1),
('Caner Yıldız', 31, 'DF', 78, 3800000, 3, 8, 1),
('Serkan Aksoy', 22, 'MF', 79, 1100000, 1, 2, 1),
('Burak Eren', 29, 'FW', 74, 2900000, 2, 10, 1),
('Emre Şahin', 27, 'GK', 81, 2000000, 0, 0, 1),
('Kerem Altun', 25, 'DF', 83, 2200000, 0, 0, 1),
('Umut Çelik', 20, 'FW', 70, 900000, 2, 12, 1),
('Oğuzhan Aydın', 30, 'MF', 76, 1700000, 2, 6, 1),
('Arda Koç', 26, 'DF', 80, 1900000, 1, 2, 1);

-- =====================================================
-- INDEXES
-- =====================================================
CREATE INDEX idx_players_team ON players(team_id);
CREATE INDEX idx_stats_player_season ON player_stats(player_id, season);
CREATE INDEX idx_squad_team_role ON squad(team_id, role);
CREATE INDEX idx_fixtures_team_status ON fixtures(team_id, status);
CREATE INDEX idx_fixtures_date ON fixtures(match_date);
