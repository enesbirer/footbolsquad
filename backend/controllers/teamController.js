const { validationResult, body, param } = require('express-validator');
const Team = require('../models/teamModel');
const { handleDbError } = require('../utils/mockDataHelper');

async function list(req, res, next) { try { const rows = await Team.listTeams(); res.json({ success: true, data: rows }); } catch (e) { try { handleDbError(e, res, 'teams', req); } catch(ex) { next(ex); } } }
async function get(req, res, next) { try { const row = await Team.getTeam(req.params.id); if (!row) return res.status(404).json({ success:false, message:'Not Found' }); res.json({ success:true, data: row }); } catch (e) { try { handleDbError(e, res, 'team_info', req); } catch(ex) { next(ex); } } }
async function create(req, res, next) { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() }); const id = await Team.createTeam(req.body); res.status(201).json({ success:true, id }); } catch (e) { next(e); } }
async function update(req, res, next) { try { const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ success:false, errors: errors.array() }); await Team.updateTeam(req.params.id, req.body); res.json({ success:true }); } catch (e) { next(e); } }
async function remove(req, res, next) { try { await Team.deleteTeam(req.params.id); res.json({ success:true }); } catch (e) { next(e); } }
async function stats(req, res, next) { try { const s = await Team.computeTeamStats(Number(req.params.team_id)); res.json({ success:true, data: s }); } catch (e) { next(e); } }
async function seasonStats(req, res, next) { try { const s = await Team.computeSeasonStats(Number(req.params.team_id)); res.json({ success:true, data: s }); } catch (e) { next(e); } }

function validatorsCreate() {
  return [
    body('team_name').isString().isLength({ min: 2 }),
    body('stadium_capacity').optional().isInt({ min: 0 }),
    body('stadium_fill_rate').optional().isFloat({ min: 0, max: 100 }),
    body('total_team_value').optional().isFloat({ min: 0 }),
    body('total_salary_expense').optional().isFloat({ min: 0 }),
    body('budget').optional().isFloat({ min: 0 }),
    body('budget_gap').optional().isFloat()
  ];
}

module.exports = { list, get, create, update, remove, stats, seasonStats, validatorsCreate };
