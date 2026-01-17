const knex = require('../config/knex');
const mock = require('../mock/mockData');
const { mockTeams, getSquadByTeamId } = require('../utils/mockDataHelper');

async function listTeams() {
  try { return await knex('teams').select('*'); }
  catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) {
      console.error("Database Error (No Fallback):", e);
      throw e;
    }
    // Only warn if not already known connection issue, to keep logs clean
    if (e.code !== 'ECONNREFUSED' && e.code !== 'ETIMEDOUT') {
        console.warn("Database Error (Using Fallback):", e.message);
    }
    return mockTeams;
  }
}

async function getTeam(id) {
  try { const row = await knex('teams').where({ id }).first(); return row || null; }
  catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) {
      console.error("Database Error (No Fallback):", e);
      throw e;
    }
    if (e.code !== 'ECONNREFUSED' && e.code !== 'ETIMEDOUT') {
        console.warn("Database Error (Using Fallback):", e.message);
    }
    const teamId = Number(id);
    return mockTeams.find(t => t.id === teamId) || mockTeams[0];
  }
}

async function createTeam(data) {
  try { const [id] = await knex('teams').insert(data); return id; }
  catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) throw e;
    return 1;
  }
}

async function updateTeam(id, data) {
  try { await knex('teams').where({ id }).update(data); }
  catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) throw e;
  }
}

async function deleteTeam(id) {
  try { await knex('teams').where({ id }).del(); }
  catch (e) {
    const useMock = process.env.DB_FALLBACK === '1' || e.code === 'ETIMEDOUT' || e.code === 'ECONNREFUSED' || /Timeout acquiring a connection/i.test(e.message || '');
    if (!useMock) throw e;
  }
}

async function computeTeamStats(team_id) {
  try {
    const avgAgeRow = await knex('players').where({ team_id }).avg({ average_age: 'age' }).first();
    const avgRatingRow = await knex('players').where({ team_id }).avg({ average_rating: 'rating' }).first();
    const totalSalaryRow = await knex('players').where({ team_id }).sum({ total_salary: 'salary' }).first();
    const totalMarketRow = await knex('metrics').whereIn('player_id', knex('players').select('id').where({ team_id })).sum({ total_market_value: 'market_value' }).first();
    const goalsRow = await knex('player_stats').whereIn('player_id', knex('players').select('id').where({ team_id })).sum({ total_goals: 'goals' }).first();
    const assistsRow = await knex('player_stats').whereIn('player_id', knex('players').select('id').where({ team_id })).sum({ total_assists: 'assists' }).first();
    const cardsRow = await knex('matches').whereIn('fixture_id', knex('fixtures').select('id').where({ team_id })).sum({ total_cards_yellow: 'yellow_cards', total_cards_red: 'red_cards' }).first();
    const playerCountRow = await knex('players').where({ team_id }).count({ count: '*' }).first();
    const team = await knex('teams').where({ id: team_id }).first();
    const average_age = Number(avgAgeRow?.average_age || 0).toFixed(2);
    const average_rating = Number(avgRatingRow?.average_rating || 0).toFixed(2);
    const total_salary = Number(totalSalaryRow?.total_salary || 0);
    const total_market_value = Number(totalMarketRow?.total_market_value || 0);
    const total_goals = Number(goalsRow?.total_goals || 0);
    const total_assists = Number(assistsRow?.total_assists || 0);
    const total_cards_yellow = Number(cardsRow?.total_cards_yellow || 0);
    const total_cards_red = Number(cardsRow?.total_cards_red || 0);
    const player_count = Number(playerCountRow?.count || 0);
    const budget_gap = Number((team?.budget || 0) - (team?.total_salary_expense || total_salary));
    const stadium_fill_rate = Number(team?.stadium_fill_rate || 0);
    const send = { average_age: Number(average_age), average_rating: Number(average_rating), total_salary, total_market_value, total_goals, total_assists, total_cards_yellow, total_cards_red, budget_gap, stadium_fill_rate, player_count };
    return send;
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) {
      console.error("Database Error (No Fallback):", e);
      throw e;
    }
    if (e.code !== 'ECONNREFUSED' && e.code !== 'ETIMEDOUT') {
        console.warn("Database Error (Using Fallback):", e.message);
    }
    const players = getSquadByTeamId(team_id);
    const team = mockTeams.find(t => t.id === team_id) || mockTeams[0];
    
    const average_age = players.length ? players.reduce((a,p)=>a+Number(p.age||0),0)/players.length : 0;
    const average_rating = players.length ? players.reduce((a,p)=>a+Number(p.rating||0),0)/players.length : 0;
    const total_salary = players.reduce((a,p)=>a+Number(p.salary||0),0);
    // Approximate market value based on rating if not available
    const total_market_value = players.reduce((a,p)=>a+(p.rating * 100000), 0); 
    
    // Mock stats
    const total_goals = Math.floor(Math.random() * 50);
    const total_assists = Math.floor(Math.random() * 40);
    const total_cards_yellow = Math.floor(Math.random() * 60);
    const total_cards_red = Math.floor(Math.random() * 5);
    
    const budget_gap = Number((team?.budget || 0) - (team?.total_salary_expense || total_salary));
    const stadium_fill_rate = Number(team?.stadium_fill_rate || 0);
    
    return { 
      average_age: Number(average_age.toFixed(2)), 
      average_rating: Number(average_rating.toFixed(2)), 
      total_salary, 
      total_market_value, 
      total_goals, 
      total_assists, 
      total_cards_yellow, 
      total_cards_red, 
      budget_gap, 
      stadium_fill_rate, 
      player_count: players.length 
    };
  }
}

async function computeSeasonStats(team_id) {
  try {
    const played = await knex('fixtures').where({ team_id, status: 'played' }).pluck('id');
    if (!played.length) return { avg_goals: 0, avg_pass_accuracy: 0, avg_yellow: 0, avg_red: 0, avg_possession: 0, avg_opponent_goals: 0, ppg: 0, win_pct: 0, draw_pct: 0, loss_pct: 0 };
    const rows = await knex('matches').whereIn('fixture_id', played);
    const count = rows.length || 1;
    const sum = rows.reduce((a,m)=>({ goals_for:a.goals_for+m.goals_for, goals_against:a.goals_against+m.goals_against, pass_accuracy:a.pass_accuracy+m.pass_accuracy, yellow:a.yellow+m.yellow_cards, red:a.red+m.red_cards, possession:a.possession+m.possession, points:a.points+m.points }), { goals_for:0, goals_against:0, pass_accuracy:0, yellow:0, red:0, possession:0, points:0 });
    const fixtures = await knex('fixtures').where({ team_id, status: 'played' });
    const wins = fixtures.filter(f=>f.result==='win').length;
    const draws = fixtures.filter(f=>f.result==='draw').length;
    const losses = fixtures.filter(f=>f.result==='loss').length;
    const total = fixtures.length || 1;
    return {
      avg_goals: Number((sum.goals_for/count).toFixed(2)),
      avg_pass_accuracy: Number((sum.pass_accuracy/count).toFixed(2)),
      avg_yellow: Number((sum.yellow/count).toFixed(2)),
      avg_red: Number((sum.red/count).toFixed(2)),
      avg_possession: Number((sum.possession/count).toFixed(2)),
      avg_opponent_goals: Number((sum.goals_against/count).toFixed(2)),
      ppg: Number((sum.points/count).toFixed(2)),
      win_pct: Number(((wins/total)*100).toFixed(2)),
      draw_pct: Number(((draws/total)*100).toFixed(2)),
      loss_pct: Number(((losses/total)*100).toFixed(2))
    };
  } catch (e) {
    const useMock = process.env.DB_FALLBACK === '1';
    if (!useMock) throw e;
    return { avg_goals: 0, avg_pass_accuracy: 0, avg_yellow: 0, avg_red: 0, avg_possession: 0, avg_opponent_goals: 0, ppg: 0, win_pct: 0, draw_pct: 0, loss_pct: 0 };
  }
}

module.exports = { listTeams, getTeam, createTeam, updateTeam, deleteTeam, computeTeamStats, computeSeasonStats };
