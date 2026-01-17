const express = require('express');
const ctrl = require('../controllers/teamController');
const router = express.Router();

router.get('/team', ctrl.list);
router.get('/team/:id', ctrl.get);
router.post('/team', ctrl.validatorsCreate(), ctrl.create);
router.put('/team/:id', ctrl.validatorsCreate(), ctrl.update);
router.delete('/team/:id', ctrl.remove);
router.get('/team/stats/:team_id', ctrl.stats);
router.get('/team/season-stats/:team_id', ctrl.seasonStats);

module.exports = router;
