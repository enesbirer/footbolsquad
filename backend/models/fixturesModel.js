const knex = require('../config/knex');

async function listFixtures(team_id) { return knex('fixtures').where({ team_id }).select('*'); }
async function getFixture(id) { return knex('fixtures').where({ id }).first(); }
async function createFixture(data) { const [id] = await knex('fixtures').insert(data); return id; }
async function updateFixture(id, data) { await knex('fixtures').where({ id }).update(data); }
async function deleteFixture(id) { await knex('fixtures').where({ id }).del(); }
async function upcoming(team_id) { return knex('fixtures').where({ team_id, status: 'upcoming' }).orderBy('match_date','asc'); }
async function played(team_id) { return knex('fixtures').where({ team_id, status: 'played' }).orderBy('match_date','desc'); }
async function season(team_id) { return knex('fixtures').where({ team_id }).orderBy('week','asc'); }

module.exports = { listFixtures, getFixture, createFixture, updateFixture, deleteFixture, upcoming, played, season };
