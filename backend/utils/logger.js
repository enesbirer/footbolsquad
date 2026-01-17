const pool = require('../config/db');

async function logOperation(tableName, operationType, recordId, oldData = null, newData = null, actor = 'system') {
  const map = {
    players: 'logs_players',
    teams: 'logs_teams',
    matches: 'logs_matches',
    squad: 'logs_squad',
    metrics: 'logs_metrics',
    users: 'logs_users'
  };
  const target = map[tableName] || 'islem_loglari';
  try {
    if (target === 'islem_loglari') {
      await pool.query(
        `INSERT INTO islem_loglari (table_name, operation_type, record_id, old_data, new_data, actor)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          tableName,
          operationType,
          recordId || 0,
          oldData ? JSON.stringify(oldData) : null,
          newData ? JSON.stringify(newData) : null,
          actor
        ]
      );
    } else {
      await pool.query(
        `INSERT INTO ${target} (operation_type, record_id, old_data, new_data, actor)
         VALUES (?, ?, ?, ?, ?)`,
        [
          operationType,
          recordId || 0,
          oldData ? JSON.stringify(oldData) : null,
          newData ? JSON.stringify(newData) : null,
          actor
        ]
      );
    }
  } catch (err) {
    console.error('Logging error:', err.message);
  }
}

module.exports = { logOperation };
