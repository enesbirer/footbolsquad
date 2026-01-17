const pool = require('../config/db');
const { validationResult } = require('express-validator');
const mock = require('../mock/mockData');

// POST /compare
// body: { playerA: number, playerB: number }
async function comparePlayers(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const { playerA, playerB } = req.body;
    let rows;
    try {
      const [dbRows] = await pool.query(
        `SELECT p.id, p.name, p.age, p.position, p.rating, p.salary, p.injury_count, p.missed_matches,
                IFNULL(SUM(ps.goals),0) AS goals, IFNULL(SUM(ps.assists),0) AS assists,
                IFNULL(SUM(ps.matches_played),0) AS matches
         FROM players p
         LEFT JOIN player_stats ps ON ps.player_id = p.id
         WHERE p.id IN (?, ?)
         GROUP BY p.id`,
        [playerA, playerB]
      );
      rows = dbRows;
    } catch (e) {
      const useMock = process.env.DB_FALLBACK === '1' || e.code === 'ETIMEDOUT' || e.code === 'ECONNREFUSED' || e.message.includes('Timeout') || e.code === 'ER_OPTION_PREVENTS_STATEMENT';
      if (!useMock) throw e;
      console.warn("Database Error (Using Fallback for Compare):", e.message);
      // Fallback: find in mock
      rows = mock.players.filter(p => p.id === Number(playerA) || p.id === Number(playerB)).map(p => {
         // mock stats
         const stats = mock.player_stats.filter(s => s.player_id === p.id);
         const goals = stats.reduce((a,b)=>a+b.goals,0);
         const assists = stats.reduce((a,b)=>a+b.assists,0);
         const matches = stats.length;
         return {
           id: p.id, name: p.name, age: p.age, position: p.position, rating: p.rating, salary: p.salary, injury_count: 0, missed_matches: 0,
           goals, assists, matches
         };
      });
    }

    if (rows.length !== 2) return res.status(404).json({ success: false, message: 'Players not found' });

    const [a, b] = rows[0].id === Number(playerA) ? [rows[0], rows[1]] : [rows[1], rows[0]];
    const summary = {
      a: { id: a.id, name: a.name, position: a.position, goals: a.goals, assists: a.assists, rating: a.rating, matches: a.matches, injury_count: a.injury_count, salary: a.salary },
      b: { id: b.id, name: b.name, position: b.position, goals: b.goals, assists: b.assists, rating: b.rating, matches: b.matches, injury_count: b.injury_count, salary: b.salary },
      diff: {
        goals: a.goals - b.goals,
        assists: a.assists - b.assists,
        rating: a.rating - b.rating,
        matches: a.matches - b.matches,
        injury_count: a.injury_count - b.injury_count,
        salary: a.salary - b.salary,
      }
    };
    res.json({ success: true, data: summary });
  } catch (err) { next(err); }
}

module.exports = { comparePlayers };

