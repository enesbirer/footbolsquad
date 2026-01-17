const express = require('express');
const ctrl = require('../controllers/transferController');

const router = express.Router();

router.get('/recommendations', ctrl.getRecommendations);

module.exports = router;

