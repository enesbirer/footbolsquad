const express = require('express');
const { body } = require('express-validator');
const ctrl = require('../controllers/compareController');

const router = express.Router();

router.post('/compare', [
  body('playerA').isInt({ min: 1 }),
  body('playerB').isInt({ min: 1 }),
], ctrl.comparePlayers);

module.exports = router;

