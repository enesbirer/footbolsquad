const express = require('express');
const ctrl = require('../controllers/squadController');
const router = express.Router();

router.get('/squad', ctrl.list);
router.get('/squad/:id', ctrl.get);
router.post('/squad', ctrl.validators(), ctrl.create);
router.put('/squad/:id', ctrl.validators(), ctrl.update);
router.delete('/squad/:id', ctrl.remove);
router.get('/squad/summary/:team_id', ctrl.summary);
router.get('/squad/best11/:team_id', ctrl.best11);
router.get('/squad/average-rating/:team_id', ctrl.averageRating);

module.exports = router;
