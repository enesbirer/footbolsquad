-- 1. Log table creation
CREATE TABLE IF NOT EXISTS islem_loglari (
    id INT AUTO_INCREMENT PRIMARY KEY,
    table_name VARCHAR(50) NOT NULL,
    operation_type ENUM('INSERT', 'UPDATE', 'DELETE') NOT NULL,
    record_id INT NOT NULL,
    old_data JSON,
    new_data JSON,
    operation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actor VARCHAR(50) DEFAULT 'system'
);

-- 2. Triggers
DELIMITER $$

-- Players: rating, salary, team_id
DROP TRIGGER IF EXISTS trg_players_after_insert$$
CREATE TRIGGER trg_players_after_insert AFTER INSERT ON players
FOR EACH ROW
BEGIN
    INSERT INTO islem_loglari (table_name, operation_type, record_id, new_data)
    VALUES ('players', 'INSERT', NEW.id, JSON_OBJECT(
        'rating', NEW.rating,
        'salary', NEW.salary,
        'team_id', NEW.team_id
    ));
END$$

DROP TRIGGER IF EXISTS trg_players_after_update$$
CREATE TRIGGER trg_players_after_update AFTER UPDATE ON players
FOR EACH ROW
BEGIN
    IF NOT (NEW.rating <=> OLD.rating AND NEW.salary <=> OLD.salary AND NEW.team_id <=> OLD.team_id) THEN
        INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data, new_data)
        VALUES ('players', 'UPDATE', NEW.id, 
            JSON_OBJECT('rating', OLD.rating, 'salary', OLD.salary, 'team_id', OLD.team_id),
            JSON_OBJECT('rating', NEW.rating, 'salary', NEW.salary, 'team_id', NEW.team_id)
        );
    END IF;
END$$

DROP TRIGGER IF EXISTS trg_players_after_delete$$
CREATE TRIGGER trg_players_after_delete AFTER DELETE ON players
FOR EACH ROW
BEGIN
    INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data)
    VALUES ('players', 'DELETE', OLD.id, JSON_OBJECT(
        'rating', OLD.rating,
        'salary', OLD.salary,
        'team_id', OLD.team_id
    ));
END$$

-- Teams: budget, total_team_value
DROP TRIGGER IF EXISTS trg_teams_after_update$$
CREATE TRIGGER trg_teams_after_update AFTER UPDATE ON teams
FOR EACH ROW
BEGIN
    IF NOT (NEW.budget <=> OLD.budget AND NEW.total_team_value <=> OLD.total_team_value) THEN
        INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data, new_data)
        VALUES ('teams', 'UPDATE', NEW.id,
            JSON_OBJECT('budget', OLD.budget, 'total_team_value', OLD.total_team_value),
            JSON_OBJECT('budget', NEW.budget, 'total_team_value', NEW.total_team_value)
        );
    END IF;
END$$

-- Metrics: market_value
DROP TRIGGER IF EXISTS trg_metrics_after_update$$
CREATE TRIGGER trg_metrics_after_update AFTER UPDATE ON metrics
FOR EACH ROW
BEGIN
    IF NOT (NEW.market_value <=> OLD.market_value) THEN
        INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data, new_data)
        VALUES ('metrics', 'UPDATE', NEW.id,
            JSON_OBJECT('market_value', OLD.market_value),
            JSON_OBJECT('market_value', NEW.market_value)
        );
    END IF;
END$$

-- Squad: role changes
DROP TRIGGER IF EXISTS trg_squad_after_insert$$
CREATE TRIGGER trg_squad_after_insert AFTER INSERT ON squad
FOR EACH ROW
BEGIN
    INSERT INTO islem_loglari (table_name, operation_type, record_id, new_data)
    VALUES ('squad', 'INSERT', NEW.id, JSON_OBJECT(
        'player_id', NEW.player_id,
        'role', NEW.role
    ));
END$$

DROP TRIGGER IF EXISTS trg_squad_after_update$$
CREATE TRIGGER trg_squad_after_update AFTER UPDATE ON squad
FOR EACH ROW
BEGIN
    IF NOT (NEW.role <=> OLD.role) THEN
        INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data, new_data)
        VALUES ('squad', 'UPDATE', NEW.id,
            JSON_OBJECT('role', OLD.role),
            JSON_OBJECT('role', NEW.role)
        );
    END IF;
END$$

DROP TRIGGER IF EXISTS trg_squad_after_delete$$
CREATE TRIGGER trg_squad_after_delete AFTER DELETE ON squad
FOR EACH ROW
BEGIN
    INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data)
    VALUES ('squad', 'DELETE', OLD.id, JSON_OBJECT(
        'player_id', OLD.player_id,
        'role', OLD.role
    ));
END$$

-- Matches: goals_for, goals_against, points
DROP TRIGGER IF EXISTS trg_matches_after_update$$
CREATE TRIGGER trg_matches_after_update AFTER UPDATE ON matches
FOR EACH ROW
BEGIN
    IF NOT (NEW.goals_for <=> OLD.goals_for AND NEW.goals_against <=> OLD.goals_against AND NEW.points <=> OLD.points) THEN
        INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data, new_data)
        VALUES ('matches', 'UPDATE', NEW.id,
            JSON_OBJECT('goals_for', OLD.goals_for, 'goals_against', OLD.goals_against, 'points', OLD.points),
            JSON_OBJECT('goals_for', NEW.goals_for, 'goals_against', NEW.goals_against, 'points', NEW.points)
        );
    END IF;
END$$

DROP TRIGGER IF EXISTS trg_matches_after_insert$$
CREATE TRIGGER trg_matches_after_insert AFTER INSERT ON matches
FOR EACH ROW
BEGIN
    INSERT INTO islem_loglari (table_name, operation_type, record_id, new_data)
    VALUES ('matches', 'INSERT', NEW.id, JSON_OBJECT(
        'goals_for', NEW.goals_for, 
        'goals_against', NEW.goals_against, 
        'points', NEW.points
    ));
END$$

-- Users: INSERT and DELETE
DROP TRIGGER IF EXISTS trg_users_after_insert$$
CREATE TRIGGER trg_users_after_insert AFTER INSERT ON users
FOR EACH ROW
BEGIN
    INSERT INTO islem_loglari (table_name, operation_type, record_id, new_data)
    VALUES ('users', 'INSERT', NEW.id, JSON_OBJECT(
        'name', NEW.name,
        'manager_name', NEW.manager_name,
        'team_preference', NEW.team_preference,
        'theme_color', NEW.theme_color
    ));
END$$

DROP TRIGGER IF EXISTS trg_users_after_delete$$
CREATE TRIGGER trg_users_after_delete AFTER DELETE ON users
FOR EACH ROW
BEGIN
    INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data)
    VALUES ('users', 'DELETE', OLD.id, JSON_OBJECT(
        'name', OLD.name,
        'manager_name', OLD.manager_name,
        'team_preference', OLD.team_preference,
        'theme_color', OLD.theme_color
    ));
END$$

DELIMITER ;

-- 3. SQL Views

-- v_all_logs
CREATE OR REPLACE VIEW v_all_logs AS
SELECT * FROM islem_loglari ORDER BY operation_time DESC;

-- v_player_changes
CREATE OR REPLACE VIEW v_player_changes AS
SELECT * FROM islem_loglari 
WHERE table_name = 'players' 
ORDER BY operation_time DESC;

-- v_match_results_log
CREATE OR REPLACE VIEW v_match_results_log AS
SELECT * FROM islem_loglari 
WHERE table_name = 'matches' 
ORDER BY operation_time DESC;

-- 4. Sample SELECT Queries
-- SELECT * FROM v_all_logs LIMIT 10;
-- SELECT * FROM v_player_changes WHERE record_id = 1; 
-- SELECT * FROM islem_loglari WHERE table_name = 'teams' AND JSON_EXTRACT(new_data, '$.budget') < JSON_EXTRACT(old_data, '$.budget');
