const express = require('express');
const router = express.Router();
const cuttingQueueController = require('../controllers/cuttingQueue.controller');
const authenticateToken = require('../middleware/auth.middleware');

router.use(authenticateToken); // Protect all routes

router.get('/', cuttingQueueController.getQueue);
router.post('/', cuttingQueueController.addToQueue);
// router.put('/:id/process', cuttingQueueController.moveToProcess); // Old
router.patch('/:id/move-to-processing', cuttingQueueController.moveToProcess);
router.delete('/:id', cuttingQueueController.removeFromQueue);

module.exports = router;
