const { validationResult } = require('express-validator');
const Stats = require('../models/statsModel');

// GET /player/:id/stats
async function getPlayerStats(req, res, next) {
  try {
    const { id } = req.params;
    const rows = await Stats.getStatsByPlayer(id);
    res.json({ success: true, data: rows });
  } catch (err) { next(err); }
}

// POST /stats
async function createStats(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
    const id = await Stats.createStats(req.body);
    res.status(201).json({ success: true, id });
  } catch (err) { next(err); }
}

module.exports = { getPlayerStats, createStats };

