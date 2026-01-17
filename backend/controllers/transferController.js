const pool = require('../config/db');
const { calculateRecommendationScore } = require('../utils/calculations');
const mock = require('../mock/mockData');

// GET /recommendations
async function getRecommendations(req, res, next) {
  try {
    const teamIdsParam = (req.query.team_ids || '').trim();
    const teamIds = teamIdsParam ? teamIdsParam.split(',').map(id => Number(id)).filter(Boolean) : [];
    let rows;
    try {
      const [dbRows] = await pool.query(
        `SELECT p.id, p.name, p.position, p.age, p.rating, p.salary,
                m.consistency_score, m.injury_risk, m.contribution_score, m.market_value,
                AVG(ps.avg_rating) AS avg_rating
         FROM players p
         LEFT JOIN metrics m ON m.player_id = p.id
         LEFT JOIN player_stats ps ON ps.player_id = p.id
         GROUP BY p.id`
      );
      rows = dbRows;
    } catch (e) {
      const useMock = process.env.DB_FALLBACK === '1' || e.code === 'ETIMEDOUT' || e.code === 'ECONNREFUSED';
      if (!useMock) throw e;
      rows = mock.players.map(p => {
        const m = mock.metrics.find(mm => mm.player_id === p.id) || {};
        const avg = mock.player_stats.filter(s => s.player_id === p.id).reduce((a,b)=>a+Number(b.avg_rating||0),0);
        const cnt = mock.player_stats.filter(s => s.player_id === p.id).length || 1;
        return { id: p.id, name: p.name, position: p.position, age: p.age, rating: p.rating, salary: p.salary,
          consistency_score: m.consistency_score, injury_risk: m.injury_risk, contribution_score: m.contribution_score, market_value: m.market_value,
          avg_rating: avg/cnt };
      });
    }

    const send = [];
    const buy = [];
    rows.forEach(r => {
      const avg_rating = r.avg_rating || r.rating || 0;
      const score = calculateRecommendationScore({
        avg_rating,
        contribution_score: r.contribution_score || 0,
        injury_risk: r.injury_risk || 0,
        salary: r.salary || 0,
      });

      const sendCriteria = (r.injury_risk || 0) > 60 || (r.rating || 0) < 75 || (r.contribution_score || 0) < 50 || (r.salary || 0) > 3.0;
      const buyCriteria = (r.rating || 0) >= 80 && (r.injury_risk || 0) <= 40 && (r.contribution_score || 0) >= 65 && (r.market_value || 0) > 0;

      const item = {
        id: r.id,
        name: r.name,
        position: r.position,
        age: r.age,
        rating: r.rating,
        salary: r.salary,
        metrics: {
          consistency_score: r.consistency_score,
          injury_risk: r.injury_risk,
          contribution_score: r.contribution_score,
          market_value: r.market_value,
          avg_rating,
          score,
        }
      };

      const inTeam = teamIds.length ? teamIds.includes(Number(r.id)) : false;
      if (sendCriteria && (teamIds.length ? inTeam : true)) send.push(item);
      if (buyCriteria && (teamIds.length ? !inTeam : true)) buy.push(item);
    });

    // Skora göre sırala
    send.sort((a,b) => b.metrics.score - a.metrics.score);
    buy.sort((a,b) => b.metrics.score - a.metrics.score);

    res.json({ success: true, data: { sell: send.slice(0,3), buy: buy.slice(0,3) } });
  } catch (err) { next(err); }
}

module.exports = { getRecommendations };
