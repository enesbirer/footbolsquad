const express = require('express');
const { body } = require('express-validator');
const ctrl = require('../controllers/playerController');

const router = express.Router();

router.get('/players', ctrl.listPlayers);
router.get('/player/:id', ctrl.getPlayer);

router.post('/player', [
  body('name').isString().isLength({ min: 2 }),
  body('age').isInt({ min: 15, max: 50 }),
  body('position').isIn(['GK','DF','MF','FW']),
  body('rating').isFloat({ min: 0, max: 99 }),
  body('salary').isFloat({ min: 0 }),
  body('injury_count').isInt({ min: 0 }),
  body('missed_matches').isInt({ min: 0 }),
], ctrl.createPlayer);

router.put('/player/:id', [
  body('name').isString().isLength({ min: 2 }),
  body('age').isInt({ min: 15, max: 50 }),
  body('position').isIn(['GK','DF','MF','FW']),
  body('rating').isFloat({ min: 0, max: 99 }),
  body('salary').isFloat({ min: 0 }),
  body('injury_count').isInt({ min: 0 }),
  body('missed_matches').isInt({ min: 0 }),
], ctrl.updatePlayer);

router.delete('/player/:id', ctrl.deletePlayer);

module.exports = router;

