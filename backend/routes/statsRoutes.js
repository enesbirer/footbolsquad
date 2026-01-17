const express = require('express');
const { body } = require('express-validator');
const ctrl = require('../controllers/statsController');

const router = express.Router();

router.get('/player/:id/stats', ctrl.getPlayerStats);
router.post('/stats', [
  body('player_id').isInt({ min: 1 }),
  body('season').isString().isLength({ min: 4 }),
  body('matches_played').isInt({ min: 0 }),
  body('goals').isInt({ min: 0 }),
  body('assists').isInt({ min: 0 }),
  body('avg_rating').isFloat({ min: 0, max: 10 }),
], ctrl.createStats);

module.exports = router;

