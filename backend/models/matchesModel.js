const knex = require('../config/knex');

async function listMatches(team_id) {
  return knex('matches').whereIn('fixture_id', knex('fixtures').select('id').where({ team_id })).select('*');
}
async function getMatch(id) { return knex('matches').where({ id }).first(); }
async function createMatch(data) { const [id] = await knex('matches').insert(data); return id; }
async function updateMatch(id, data) { await knex('matches').where({ id }).update(data); }
async function deleteMatch(id) { await knex('matches').where({ id }).del(); }
async function lineup(match_id) { return knex('match_lineups').where({ match_id }).select('*'); }
async function addLineup(data) { const [id] = await knex('match_lineups').insert(data); return id; }
async function updateLineup(id, data) { await knex('match_lineups').where({ id }).update(data); }
async function deleteLineup(id) { await knex('match_lineups').where({ id }).del(); }

module.exports = { listMatches, getMatch, createMatch, updateMatch, deleteMatch, lineup, addLineup, updateLineup, deleteLineup };
