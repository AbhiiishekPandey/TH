const express = require('express');
const router = express.Router();
const processingController = require('../controllers/processing.controller');
const authenticateToken = require('../middleware/auth.middleware');

router.use(authenticateToken); // Protect all routes

router.get('/', processingController.getProcessing);
// router.post('/', processingController.createProcessing); // Future

module.exports = router;
