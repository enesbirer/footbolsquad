// Player model sorguları
const pool = require('../config/db');
const mock = require('../mock/mockData');

async function getPlayers({ age, position, min_rating, max_salary, order_by, search, age_min, age_max, sort, team_id }) {
  const sortKey = sort || order_by;
  try {
    let where = 'WHERE 1=1';
    const params = [];
    if (age) { where += ' AND p.age = ?'; params.push(age); }
    if (age_min) { where += ' AND p.age >= ?'; params.push(age_min); }
    if (age_max) { where += ' AND p.age <= ?'; params.push(age_max); }
    if (position) { where += ' AND p.position = ?'; params.push(position); }
    if (min_rating) { where += ' AND p.rating >= ?'; params.push(min_rating); }
    if (max_salary) { where += ' AND p.salary <= ?'; params.push(max_salary); }
    if (search) { where += ' AND p.name LIKE ?'; params.push(`%${search}%`); }
    if (team_id) { where += ' AND p.team_id = ?'; params.push(team_id); }

    let order = '';
    if (sortKey === 'rating' || sortKey === 'rating_desc') order = 'ORDER BY p.rating DESC';
    else if (sortKey === 'goals' || sortKey === 'goals_desc') order = 'ORDER BY total_goals DESC';
    else if (sortKey === 'salary' || sortKey === 'salary_asc') order = 'ORDER BY p.salary ASC';

    const [rows] = await pool.query(
      `SELECT p.*, IFNULL(SUM(ps.goals),0) AS total_goals
       FROM players p
       LEFT JOIN player_stats ps ON ps.player_id = p.id
       ${where}
       GROUP BY p.id
       ${order}`,
      params
    );
    return rows;
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) throw e;
    let list = mock.players.map(p => ({ ...p, total_goals: mock.player_stats.filter(s => s.player_id === p.id).reduce((a,b)=>a+Number(b.goals||0),0) }));
    if (age) list = list.filter(p => p.age === Number(age));
    if (age_min) list = list.filter(p => p.age >= Number(age_min));
    if (age_max) list = list.filter(p => p.age <= Number(age_max));
    if (position) list = list.filter(p => p.position === position);
    if (min_rating) list = list.filter(p => p.rating >= Number(min_rating));
    if (max_salary) list = list.filter(p => p.salary <= Number(max_salary));
    if (search) list = list.filter(p => p.name.toLowerCase().includes(String(search).toLowerCase()));
    if (team_id) list = list.filter(p => p.team_id === Number(team_id));
    if (sortKey === 'rating' || sortKey === 'rating_desc') list.sort((a,b)=>b.rating-a.rating);
    else if (sortKey === 'goals' || sortKey === 'goals_desc') list.sort((a,b)=>b.total_goals-a.total_goals);
    else if (sortKey === 'salary' || sortKey === 'salary_asc') list.sort((a,b)=>a.salary-b.salary);
    return list;
  }
}

async function getPlayerById(id) {
  try {
    const [playerRows] = await pool.query(
      `SELECT p.*, m.consistency_score, m.injury_risk, m.contribution_score, m.market_value
       FROM players p
       LEFT JOIN metrics m ON m.player_id = p.id
       WHERE p.id = ?`,
      [id]
    );
    const player = playerRows[0];
    const [stats] = await pool.query(
      'SELECT * FROM player_stats WHERE player_id = ? ORDER BY season DESC',
      [id]
    );
    return { player, stats };
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) throw e;
    const player = mock.players.find(p => p.id === Number(id));
    const stats = mock.player_stats.filter(s => s.player_id === Number(id)).sort((a,b)=>b.season.localeCompare(a.season));
    const m = mock.metrics.find(m => m.player_id === Number(id)) || {};
    return { player: player ? { ...player, ...m } : null, stats };
  }
}

async function createPlayer(data) {
  const { name, age, position, rating, salary, injury_count, missed_matches } = data;
  try {
    const [res] = await pool.query(
      `INSERT INTO players (name, age, position, rating, salary, injury_count, missed_matches, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [name, age, position, rating, salary, injury_count, missed_matches]
    );
    return res.insertId;
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) throw e;
    const nextId = Math.max(...mock.players.map(p=>p.id)) + 1;
    mock.players.push({ id: nextId, name, age, position, rating, salary, injury_count, missed_matches });
    return nextId;
  }
}

async function updatePlayer(id, data) {
  const { name, age, position, rating, salary, injury_count, missed_matches } = data;
  try {
    await pool.query(
      `UPDATE players SET name=?, age=?, position=?, rating=?, salary=?, injury_count=?, missed_matches=? WHERE id=?`,
      [name, age, position, rating, salary, injury_count, missed_matches, id]
    );
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) throw e;
    const idx = mock.players.findIndex(p=>p.id===Number(id));
    if (idx>=0) mock.players[idx] = { id: Number(id), name, age, position, rating, salary, injury_count, missed_matches };
  }
}

async function deletePlayer(id) {
  try {
    await pool.query('DELETE FROM players WHERE id=?', [id]);
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1' || e.code === 'ETIMEDOUT' || e.code === 'ECONNREFUSED';
    if (!useMock) throw e;
    const idx = mock.players.findIndex(p=>p.id===Number(id));
    if (idx>=0) mock.players.splice(idx,1);
  }
}

module.exports = {
  getPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
};
