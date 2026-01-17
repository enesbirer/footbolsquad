const { validationResult, body } = require('express-validator');
const Matches = require('../models/matchesModel');
const { handleDbError } = require('../utils/mockDataHelper');

async function list(req, res, next) { try { const rows = await Matches.listMatches(Number(req.query.team_id)); res.json({ success:true, data: rows }); } catch (e) { try { handleDbError(e, res, 'matches'); } catch(ex) { next(ex); } } }
async function get(req, res, next) { try { const row = await Matches.getMatch(Number(req.params.id)); if (!row) return res.status(404).json({ success:false, message:'Not Found' }); res.json({ success:true, data: row }); } catch (e) { next(e); } }
async function create(req, res, next) { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() }); const id = await Matches.createMatch(req.body); res.status(201).json({ success:true, id }); } catch (e) { next(e); } }
async function update(req, res, next) { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() }); await Matches.updateMatch(Number(req.params.id), req.body); res.json({ success:true }); } catch (e) { next(e); } }
async function remove(req, res, next) { try { await Matches.deleteMatch(Number(req.params.id)); res.json({ success:true }); } catch (e) { next(e); } }
async function details(req, res, next) { try { const row = await Matches.getMatch(Number(req.params.match_id)); if (!row) return res.status(404).json({ success:false, message:'Not Found' }); res.json({ success:true, data: row }); } catch (e) { next(e); } }
async function lineup(req, res, next) { try { const rows = await Matches.lineup(Number(req.params.match_id)); res.json({ success:true, data: rows }); } catch (e) { next(e); } }
async function createLineup(req, res, next) { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() }); const id = await Matches.addLineup(req.body); res.status(201).json({ success:true, id }); } catch (e) { next(e); } }
async function updateLineup(req, res, next) { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() }); await Matches.updateLineup(Number(req.params.id), req.body); res.json({ success:true }); } catch (e) { next(e); } }
async function deleteLineup(req, res, next) { try { await Matches.deleteLineup(Number(req.params.id)); res.json({ success:true }); } catch (e) { next(e); } }

function matchValidators() {
  return [
    body('fixture_id').isInt({ min: 1 }),
    body('goals_for').optional().isInt({ min: 0 }),
    body('goals_against').optional().isInt({ min: 0 }),
    body('points').optional().isInt({ min: 0 }),
    body('possession').optional().isFloat({ min: 0, max: 100 }),
    body('shots').optional().isInt({ min: 0 }),
    body('shots_on_target').optional().isInt({ min: 0 }),
    body('yellow_cards').optional().isInt({ min: 0 }),
    body('red_cards').optional().isInt({ min: 0 }),
    body('pass_accuracy').optional().isFloat({ min: 0, max: 100 })
  ];
}

function lineupValidators() {
  return [
    body('match_id').isInt({ min: 1 }),
    body('player_id').isInt({ min: 1 }),
    body('position').isIn(['GK','DF','MF','FW']),
    body('minutes_played').optional().isInt({ min: 0 }),
    body('rating').optional().isFloat({ min: 0, max: 10 }),
    body('goals').optional().isInt({ min: 0 }),
    body('assists').optional().isInt({ min: 0 }),
    body('cards_yellow').optional().isInt({ min: 0 }),
    body('cards_red').optional().isInt({ min: 0 })
  ];
}

module.exports = { list, get, create, update, remove, details, lineup, createLineup, updateLineup, deleteLineup, matchValidators, lineupValidators };
