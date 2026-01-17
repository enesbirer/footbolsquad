const express = require('express');
const ctrl = require('../controllers/matchesController');
const router = express.Router();

router.get('/matches', ctrl.list);
router.get('/match/:id', ctrl.get);
router.post('/match', ctrl.matchValidators(), ctrl.create);
router.put('/match/:id', ctrl.matchValidators(), ctrl.update);
router.delete('/match/:id', ctrl.remove);
router.get('/matches/details/:match_id', ctrl.details);
router.get('/matches/lineup/:match_id', ctrl.lineup);
router.post('/matches/lineup', ctrl.lineupValidators(), ctrl.createLineup);
router.put('/matches/lineup/:id', ctrl.lineupValidators(), ctrl.updateLineup);
router.delete('/matches/lineup/:id', ctrl.deleteLineup);

module.exports = router;
