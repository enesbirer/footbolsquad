const { validationResult } = require('express-validator');
const Player = require('../models/playerModel');
const { handleDbError } = require('../utils/mockDataHelper');
const { logOperation } = require('../utils/logger');

// GET /players
async function listPlayers(req, res, next) {
  try {
    const { age, position, min_rating, max_salary, order_by, search, age_min, age_max, sort, team_id } = req.query;
    const players = await Player.getPlayers({ age, position, min_rating, max_salary, order_by, search, age_min, age_max, sort, team_id });
    res.json({ success: true, data: players });
  } catch (err) { 
    try { handleDbError(err, res, 'players'); } catch(e) { next(e); }
  }
}

// GET /player/:id
async function getPlayer(req, res, next) {
  try {
    const { id } = req.params;
    const result = await Player.getPlayerById(id);
    if (!result.player) return res.status(404).json({ success: false, message: 'Player not found' });
    res.json({ success: true, data: result });
  } catch (err) { 
    try { handleDbError(err, res, 'players'); } catch(e) { next(e); }
  }
}

// POST /player
async function createPlayer(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    const id = await Player.createPlayer(req.body);
    res.status(201).json({ success: true, id });
  } catch (err) { next(err); }
}

// PUT /player/:id
async function updatePlayer(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    const { id } = req.params;
    await Player.updatePlayer(id, req.body);
    res.json({ success: true });
  } catch (err) { next(err); }
}

// DELETE /player/:id
async function deletePlayer(req, res, next) {
  try {
    const { id } = req.params;
    await Player.deletePlayer(id);
    res.json({ success: true });
  } catch (err) { next(err); }
}

module.exports = {
  listPlayers,
  getPlayer,
  createPlayer,
  updatePlayer,
  deletePlayer,
};
