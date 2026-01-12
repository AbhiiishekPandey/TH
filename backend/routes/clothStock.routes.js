const express = require('express');
const router = express.Router();
const clothStockController = require('../controllers/clothStock.controller');
const authenticateToken = require('../middleware/auth.middleware');

router.use(authenticateToken); // Protect all routes below

router.get('/', clothStockController.getAllClothStock);
router.post('/', clothStockController.addClothStock);
router.put('/:id', clothStockController.updateClothStock);
router.delete('/:id', clothStockController.deleteClothStock);

module.exports = router;
