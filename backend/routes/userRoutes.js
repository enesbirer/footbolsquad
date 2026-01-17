const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/users', userController.listUsers);
router.post('/users', userController.createUser);
router.delete('/users/:id', userController.deleteUser);
router.post('/users/login', userController.logUserLogin);

module.exports = router;
