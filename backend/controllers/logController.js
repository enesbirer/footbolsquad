const pool = require('../config/db');

async function getLogs(req, res, next) {
  try {
    const { type, table, limit } = req.query;
    
    // Determine which view or table to query based on request
    let query = 'SELECT * FROM v_all_logs';
    const params = [];
    
    if (table === 'players') {
      query = 'SELECT * FROM v_player_changes';
    } else if (table === 'matches') {
      query = 'SELECT * FROM v_match_results_log';
    }

    const conditions = [];
    if (type && ['INSERT', 'UPDATE', 'DELETE'].includes(type.toUpperCase())) {
      conditions.push('operation_type = ?');
      params.push(type.toUpperCase());
    }
    
    if (table && !['players', 'matches'].includes(table)) {
       conditions.push('table_name = ?');
       params.push(table);
    }

    if (conditions.length > 0 && query.includes('v_all_logs')) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY operation_time DESC';
    
    if (limit) {
      query += ' LIMIT ?';
      params.push(Number(limit));
    } else {
      query += ' LIMIT 50';
    }

    const [rows] = await pool.query(query, params);
    const data = rows.map(r => {
      let oldData = r.old_data;
      let newData = r.new_data;
      try { if (typeof oldData === 'string') oldData = JSON.parse(oldData); } catch {}
      try { if (typeof newData === 'string') newData = JSON.parse(newData); } catch {}
      return { ...r, old_data: oldData, new_data: newData };
    });
    res.json({ success: true, data });
  } catch (err) {
    if (process.env.DB_FALLBACK === '1' && (err.code === 'ECONNREFUSED' || err.code === 'ETIMEDOUT' || err.code === 'ER_NO_SUCH_TABLE')) {
       // Silent for connection errors to avoid console spam
       // console.log('Serving MOCK logs due to DB connection error'); 
       const { type, table } = req.query;
       return res.json({ 
         success: true, 
         data: getMockLogs(table, type),
         warning: 'Veritabanı bağlantısı sağlanamadığı için örnek veriler gösteriliyor.'
       });
    }

    console.error('Log Error:', err);
    res.status(500).json({ success: false, message: 'Loglar alınırken hata oluştu: ' + err.message });
  }
}

function getMockLogs(tableFilter, typeFilter) {
  const mockLogs = [
    {
      id: 1,
      table_name: 'players',
      operation_type: 'UPDATE',
      record_id: 101,
      old_data: { rating: 82.5, salary: 1500000, team_id: 1 },
      new_data: { rating: 84.0, salary: 1750000, team_id: 1 },
      operation_time: new Date().toISOString(),
      actor: 'system'
    },
    {
      id: 2,
      table_name: 'matches',
      operation_type: 'UPDATE',
      record_id: 45,
      old_data: { goals_for: 0, goals_against: 0, points: 1 },
      new_data: { goals_for: 2, goals_against: 1, points: 3 },
      operation_time: new Date(Date.now() - 3600000).toISOString(),
      actor: 'system'
    },
    {
      id: 3,
      table_name: 'squad',
      operation_type: 'INSERT',
      record_id: 12,
      old_data: null,
      new_data: { player_id: 5, role: 'first_eleven' },
      operation_time: new Date(Date.now() - 7200000).toISOString(),
      actor: 'system'
    },
    {
      id: 4,
      table_name: 'players',
      operation_type: 'DELETE',
      record_id: 99,
      old_data: { rating: 65.0, salary: 500000, team_id: 1 },
      new_data: null,
      operation_time: new Date(Date.now() - 86400000).toISOString(),
      actor: 'system'
    }
  ];

  return mockLogs.filter(log => {
    if (tableFilter && log.table_name !== tableFilter) return false;
    if (typeFilter && log.operation_type !== typeFilter) return false;
    return true;
  });
}

module.exports = {
  getLogs
};
