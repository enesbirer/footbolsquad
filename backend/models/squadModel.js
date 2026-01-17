const knex = require('../config/knex');
const mock = require('../mock/mockData');
const { getSquadByTeamId } = require('../utils/mockDataHelper');

// Helper to determine if we should use mock data
function shouldFallback(e) {
  return process.env.DB_FALLBACK === '1';
}

async function listSquad(team_id) { 
  try { 
    const rows = await knex('squad')
      .join('players', 'squad.player_id', 'players.id')
      .where({ 'squad.team_id': team_id })
      .select('squad.*', 'players.name', 'players.rating', 'players.age', 'players.position', 'players.salary', 'players.nationality'); 
    
    // If DB is empty for this team, fallback to mock data
    if (rows.length === 0) {
        // console.log(`No squad found in DB for team ${team_id}, using mock data.`);
        return getSquadByTeamId(team_id);
    }
    return rows;
  } catch (e) {
    if (shouldFallback(e)) {
       // Mock squad: return flattened players for the specific team to match DB result structure
       const mockData = getSquadByTeamId(team_id);
       return mockData;
    }
    throw e;
  }
}

async function getSquadById(id) { 
  try { return await knex('squad').where({ id }).first(); }
  catch(e) { if (shouldFallback(e)) return null; throw e; }
}

async function addSquad(data) { 
  try { const [id] = await knex('squad').insert(data); return id; }
  catch(e) { if (shouldFallback(e)) return 1; throw e; }
}

async function updateSquad(id, data) { 
  try { await knex('squad').where({ id }).update(data); }
  catch(e) { if (shouldFallback(e)) return; throw e; }
}

async function removeSquad(id) { 
  try { await knex('squad').where({ id }).del(); }
  catch(e) { if (shouldFallback(e)) return; throw e; }
}

async function summary(team_id) {
  try {
    const rows = await knex('squad').where({ team_id }).select('*');
    const ids = rows.map(r=>r.player_id);
    const players = await knex('players').whereIn('id', ids).select('*');
    const avgRating = players.length ? players.reduce((a,p)=>a+Number(p.rating||0),0)/players.length : 0;
    const totalSalary = players.reduce((a,p)=>a+Number(p.salary||0),0);
    const avgAge = players.length ? players.reduce((a,p)=>a+Number(p.age||0),0)/players.length : 0;
    const playerCount = players.length;
    return { average_rating: Number(avgRating.toFixed(2)), total_salary: Number(totalSalary), average_age: Number(avgAge.toFixed(2)), player_count: playerCount };
  } catch (e) {
    if (shouldFallback(e)) {
      // Use mock players for the specific team
      const players = getSquadByTeamId(team_id);
      
      const avgRating = players.length ? players.reduce((a,p)=>a+Number(p.rating||0),0)/players.length : 0;
      const totalSalary = players.reduce((a,p)=>a+Number(p.salary||0),0); // salary might be missing in mock helper map?
      const avgAge = players.length ? players.reduce((a,p)=>a+Number(p.age||0),0)/players.length : 0;
      return { average_rating: Number(avgRating.toFixed(2)), total_salary: Number(totalSalary), average_age: Number(avgAge.toFixed(2)), player_count: players.length };
    }
    throw e;
  }
}

async function best11(team_id) {
  try {
    const rows = await knex('squad').where({ team_id }).select('*');
    const ids = rows.filter(r=>r.role==='first_eleven').map(r=>r.player_id);
    let list = await knex('players').whereIn('id', ids).select('*');
    if (list.length < 11) {
      const more = await knex('players').where({ team_id }).orderBy('rating','desc').limit(11-list.length);
      const existing = new Set(list.map(p=>p.id));
      more.forEach(p=>{ if (!existing.has(p.id)) list.push(p); });
    }
    return list.slice(0,11);
  } catch (e) {
    if (shouldFallback(e)) {
       // Return first 11 mock players for the specific team
       const players = getSquadByTeamId(team_id);
       return players.filter(p => p.role === 'first_eleven');
    }
    throw e;
  }
}

async function averageRating(team_id) {
  try {
    const rows = await knex('squad').where({ team_id }).select('*');
    const ids = rows.map(r=>r.player_id);
    const players = await knex('players').whereIn('id', ids).select('rating');
    const avg = players.length ? players.reduce((a,p)=>a+Number(p.rating||0),0)/players.length : 0;
    return Number(avg.toFixed(2));
  } catch (e) {
    if (shouldFallback(e)) {
      const players = getSquadByTeamId(team_id);
      const avg = players.length ? players.reduce((a,p)=>a+Number(p.rating||0),0)/players.length : 0;
      return Number(avg.toFixed(2));
    }
    throw e;
  }
}

module.exports = { listSquad, getSquadById, addSquad, updateSquad, removeSquad, summary, best11, averageRating };
