const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupAudit() {
  // Use DB config from env
  const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'football_db',
    multipleStatements: true
  };

  let connection;
  try {
    connection = await mysql.createConnection(config);
    console.log('Connected to DB. Setting up audit logs...');

    // 1. Create legacy combined table
    await connection.query(`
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
    `);
    console.log('Table islem_loglari created/verified.');

    // 1.b Create separate log tables
    await connection.query(`
      CREATE TABLE IF NOT EXISTS logs_players (
        id INT AUTO_INCREMENT PRIMARY KEY,
        record_id INT NOT NULL,
        operation_type ENUM('INSERT','UPDATE','DELETE') NOT NULL,
        old_data JSON,
        new_data JSON,
        operation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        actor VARCHAR(50) DEFAULT 'system'
      );
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS logs_teams (
        id INT AUTO_INCREMENT PRIMARY KEY,
        record_id INT NOT NULL,
        operation_type ENUM('INSERT','UPDATE','DELETE') NOT NULL,
        old_data JSON,
        new_data JSON,
        operation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        actor VARCHAR(50) DEFAULT 'system'
      );
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS logs_matches (
        id INT AUTO_INCREMENT PRIMARY KEY,
        record_id INT NOT NULL,
        operation_type ENUM('INSERT','UPDATE','DELETE') NOT NULL,
        old_data JSON,
        new_data JSON,
        operation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        actor VARCHAR(50) DEFAULT 'system'
      );
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS logs_squad (
        id INT AUTO_INCREMENT PRIMARY KEY,
        record_id INT NOT NULL,
        operation_type ENUM('INSERT','UPDATE','DELETE') NOT NULL,
        old_data JSON,
        new_data JSON,
        operation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        actor VARCHAR(50) DEFAULT 'system'
      );
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS logs_metrics (
        id INT AUTO_INCREMENT PRIMARY KEY,
        record_id INT NOT NULL,
        operation_type ENUM('INSERT','UPDATE','DELETE') NOT NULL,
        old_data JSON,
        new_data JSON,
        operation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        actor VARCHAR(50) DEFAULT 'system'
      );
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS logs_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        record_id INT NOT NULL,
        operation_type ENUM('INSERT','UPDATE','DELETE') NOT NULL,
        old_data JSON,
        new_data JSON,
        operation_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        actor VARCHAR(50) DEFAULT 'system'
      );
    `);
    console.log('Separate log tables created/verified.');

    // 2. Triggers to write into separate log tables
    const triggers = [
      `DROP TRIGGER IF EXISTS trg_players_after_insert`,
      `CREATE TRIGGER trg_players_after_insert AFTER INSERT ON players FOR EACH ROW BEGIN INSERT INTO logs_players (operation_type, record_id, new_data) VALUES ('INSERT', NEW.id, JSON_OBJECT('rating', NEW.rating, 'salary', NEW.salary, 'team_id', NEW.team_id)); END`,
      
      `DROP TRIGGER IF EXISTS trg_players_after_update`,
      `CREATE TRIGGER trg_players_after_update AFTER UPDATE ON players FOR EACH ROW BEGIN IF NOT (NEW.rating <=> OLD.rating AND NEW.salary <=> OLD.salary AND NEW.team_id <=> OLD.team_id) THEN INSERT INTO logs_players (operation_type, record_id, old_data, new_data) VALUES ('UPDATE', NEW.id, JSON_OBJECT('rating', OLD.rating, 'salary', OLD.salary, 'team_id', OLD.team_id), JSON_OBJECT('rating', NEW.rating, 'salary', NEW.salary, 'team_id', NEW.team_id)); END IF; END`,

      `DROP TRIGGER IF EXISTS trg_players_after_delete`,
      `CREATE TRIGGER trg_players_after_delete AFTER DELETE ON players FOR EACH ROW BEGIN INSERT INTO logs_players (operation_type, record_id, old_data) VALUES ('DELETE', OLD.id, JSON_OBJECT('rating', OLD.rating, 'salary', OLD.salary, 'team_id', OLD.team_id)); END`,

      `DROP TRIGGER IF EXISTS trg_teams_after_update`,
      `CREATE TRIGGER trg_teams_after_update AFTER UPDATE ON teams FOR EACH ROW BEGIN IF NOT (NEW.budget <=> OLD.budget AND NEW.total_team_value <=> OLD.total_team_value) THEN INSERT INTO logs_teams (operation_type, record_id, old_data, new_data) VALUES ('UPDATE', NEW.id, JSON_OBJECT('budget', OLD.budget, 'total_team_value', OLD.total_team_value), JSON_OBJECT('budget', NEW.budget, 'total_team_value', NEW.total_team_value)); END IF; END`,

      `DROP TRIGGER IF EXISTS trg_metrics_after_update`,
      `CREATE TRIGGER trg_metrics_after_update AFTER UPDATE ON metrics FOR EACH ROW BEGIN IF NOT (NEW.market_value <=> OLD.market_value) THEN INSERT INTO logs_metrics (operation_type, record_id, old_data, new_data) VALUES ('UPDATE', NEW.id, JSON_OBJECT('market_value', OLD.market_value), JSON_OBJECT('market_value', NEW.market_value)); END IF; END`,

      `DROP TRIGGER IF EXISTS trg_squad_after_insert`,
      `CREATE TRIGGER trg_squad_after_insert AFTER INSERT ON squad FOR EACH ROW BEGIN INSERT INTO logs_squad (operation_type, record_id, new_data) VALUES ('INSERT', NEW.id, JSON_OBJECT('player_id', NEW.player_id, 'role', NEW.role)); END`,

      `DROP TRIGGER IF EXISTS trg_squad_after_update`,
      `CREATE TRIGGER trg_squad_after_update AFTER UPDATE ON squad FOR EACH ROW BEGIN IF NOT (NEW.role <=> OLD.role) THEN INSERT INTO logs_squad (operation_type, record_id, old_data, new_data) VALUES ('UPDATE', NEW.id, JSON_OBJECT('role', OLD.role), JSON_OBJECT('role', NEW.role)); END IF; END`,

      `DROP TRIGGER IF EXISTS trg_squad_after_delete`,
      `CREATE TRIGGER trg_squad_after_delete AFTER DELETE ON squad FOR EACH ROW BEGIN INSERT INTO logs_squad (operation_type, record_id, old_data) VALUES ('DELETE', OLD.id, JSON_OBJECT('player_id', OLD.player_id, 'role', OLD.role)); END`,

      `DROP TRIGGER IF EXISTS trg_matches_after_update`,
      `CREATE TRIGGER trg_matches_after_update AFTER UPDATE ON matches FOR EACH ROW BEGIN IF NOT (NEW.goals_for <=> OLD.goals_for AND NEW.goals_against <=> OLD.goals_against AND NEW.points <=> OLD.points) THEN INSERT INTO logs_matches (operation_type, record_id, old_data, new_data) VALUES ('UPDATE', NEW.id, JSON_OBJECT('goals_for', OLD.goals_for, 'goals_against', OLD.goals_against, 'points', OLD.points), JSON_OBJECT('goals_for', NEW.goals_for, 'goals_against', NEW.goals_against, 'points', NEW.points)); END IF; END`,

      `DROP TRIGGER IF EXISTS trg_matches_after_insert`,
      `CREATE TRIGGER trg_matches_after_insert AFTER INSERT ON matches FOR EACH ROW BEGIN INSERT INTO logs_matches (operation_type, record_id, new_data) VALUES ('INSERT', NEW.id, JSON_OBJECT('goals_for', NEW.goals_for, 'goals_against', NEW.goals_against, 'points', NEW.points)); END`,

      `DROP TRIGGER IF EXISTS trg_users_after_insert`,
      `CREATE TRIGGER trg_users_after_insert AFTER INSERT ON users FOR EACH ROW BEGIN INSERT INTO logs_users (operation_type, record_id, new_data) VALUES ('INSERT', NEW.id, JSON_OBJECT('name', NEW.name, 'manager_name', NEW.manager_name, 'team_preference', NEW.team_preference, 'theme_color', NEW.theme_color)); END`,

      `DROP TRIGGER IF EXISTS trg_users_after_delete`,
      `CREATE TRIGGER trg_users_after_delete AFTER DELETE ON users FOR EACH ROW BEGIN INSERT INTO logs_users (operation_type, record_id, old_data) VALUES ('DELETE', OLD.id, JSON_OBJECT('name', OLD.name, 'manager_name', OLD.manager_name, 'team_preference', OLD.team_preference)); END`
    ];

    for (const sql of triggers) {
      await connection.query(sql);
    }
    console.log('Triggers created/updated.');

    // 3. Views
    await connection.query(`DROP VIEW IF EXISTS v_all_logs`);
    await connection.query(`
      CREATE VIEW v_all_logs AS
      SELECT id, 'players' AS table_name, operation_type, record_id, old_data, new_data, operation_time, actor FROM logs_players
      UNION ALL
      SELECT id, 'teams' AS table_name, operation_type, record_id, old_data, new_data, operation_time, actor FROM logs_teams
      UNION ALL
      SELECT id, 'matches' AS table_name, operation_type, record_id, old_data, new_data, operation_time, actor FROM logs_matches
      UNION ALL
      SELECT id, 'squad' AS table_name, operation_type, record_id, old_data, new_data, operation_time, actor FROM logs_squad
      UNION ALL
      SELECT id, 'metrics' AS table_name, operation_type, record_id, old_data, new_data, operation_time, actor FROM logs_metrics
      UNION ALL
      SELECT id, 'users' AS table_name, operation_type, record_id, old_data, new_data, operation_time, actor FROM logs_users
      UNION ALL
      SELECT id, table_name, operation_type, record_id, old_data, new_data, operation_time, actor FROM islem_loglari
    `);
    await connection.query(`DROP VIEW IF EXISTS v_player_changes`);
    await connection.query(`CREATE VIEW v_player_changes AS SELECT * FROM logs_players`);
    await connection.query(`DROP VIEW IF EXISTS v_match_results_log`);
    await connection.query(`CREATE VIEW v_match_results_log AS SELECT * FROM logs_matches`);
    console.log('Views created/updated.');

    console.log('Audit setup complete.');
  } catch (err) {
    console.error('Error setting up audit:', err);
  } finally {
    if (connection) await connection.end();
  }
}

setupAudit();
