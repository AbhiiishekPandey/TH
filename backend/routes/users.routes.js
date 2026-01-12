const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users.controller');

router.get('/count', usersController.getStaffCount);

module.exports = router;
