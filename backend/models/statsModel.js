// Stats model sorguları
const pool = require('../config/db');
const mock = require('../mock/mockData');

async function getStatsByPlayer(id) {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM player_stats WHERE player_id = ? ORDER BY season DESC',
      [id]
    );
    return rows;
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1' || e.code === 'ETIMEDOUT' || e.code === 'ECONNREFUSED';
    if (!useMock) throw e;
    return mock.player_stats.filter(s=>s.player_id===Number(id)).sort((a,b)=>b.season.localeCompare(a.season));
  }
}

async function createStats(data) {
  const { player_id, season, matches_played, goals, assists, avg_rating } = data;
  try {
    const [res] = await pool.query(
      `INSERT INTO player_stats (player_id, season, matches_played, goals, assists, avg_rating, created_at)
       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [player_id, season, matches_played, goals, assists, avg_rating]
    );
    return res.insertId;
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1' || e.code === 'ETIMEDOUT' || e.code === 'ECONNREFUSED';
    if (!useMock) throw e;
    const nextId = (mock.player_stats.reduce((m,s)=>Math.max(m,s.id||0),0) || 0) + 1;
    mock.player_stats.push({ id: nextId, player_id, season, matches_played, goals, assists, avg_rating });
    return nextId;
  }
}

module.exports = { getStatsByPlayer, createStats };
