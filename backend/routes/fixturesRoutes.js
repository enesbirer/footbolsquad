const express = require('express');
const ctrl = require('../controllers/fixturesController');
const router = express.Router();

router.get('/fixtures', ctrl.list);
router.get('/fixture/:id', ctrl.get);
router.post('/fixture', ctrl.validators(), ctrl.create);
router.put('/fixture/:id', ctrl.validators(), ctrl.update);
router.delete('/fixture/:id', ctrl.remove);
router.get('/fixtures/upcoming/:team_id', ctrl.upcoming);
router.get('/fixtures/played/:team_id', ctrl.played);
router.get('/fixtures/season/:team_id', ctrl.season);

module.exports = router;
