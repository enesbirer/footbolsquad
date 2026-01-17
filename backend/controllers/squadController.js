const { validationResult, body } = require('express-validator');
const Squad = require('../models/squadModel');
const { handleDbError } = require('../utils/mockDataHelper');

async function list(req, res, next) { try { const rows = await Squad.listSquad(Number(req.query.team_id)); res.json({ success:true, data: rows }); } catch (e) { try { handleDbError(e, res, 'squad'); } catch(ex) { next(ex); } } }
async function get(req, res, next) { try { const row = await Squad.getSquadById(Number(req.params.id)); if (!row) return res.status(404).json({ success:false, message:'Not Found' }); res.json({ success:true, data: row }); } catch (e) { next(e); } }
async function create(req, res, next) { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() }); const id = await Squad.addSquad(req.body); res.status(201).json({ success:true, id }); } catch (e) { next(e); } }
async function update(req, res, next) { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() }); await Squad.updateSquad(Number(req.params.id), req.body); res.json({ success:true }); } catch (e) { next(e); } }
async function remove(req, res, next) { try { await Squad.removeSquad(Number(req.params.id)); res.json({ success:true }); } catch (e) { next(e); } }
async function summary(req, res, next) { try { const d = await Squad.summary(Number(req.params.team_id)); res.json({ success:true, data: d }); } catch (e) { next(e); } }
async function best11(req, res, next) { try { const d = await Squad.best11(Number(req.params.team_id)); res.json({ success:true, data: d }); } catch (e) { next(e); } }
async function averageRating(req, res, next) { try { const v = await Squad.averageRating(Number(req.params.team_id)); res.json({ success:true, data: { average_rating: v } }); } catch (e) { next(e); } }

function validators() {
  return [
    body('team_id').isInt({ min: 1 }),
    body('player_id').isInt({ min: 1 }),
    body('position').isIn(['GK','DF','MF','FW']),
    body('role').isIn(['first_eleven','substitute','reserve']),
    body('match_fitness').optional().isFloat({ min: 0, max: 100 })
  ];
}

module.exports = { list, get, create, update, remove, summary, best11, averageRating, validators };
