const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { storeValidationRules, validate } = require('../middleware/validation');

router.get('/', authMiddleware, storeController.getAllStores);
router.post('/', authMiddleware, roleMiddleware(['admin']), storeValidationRules(), validate, storeController.createStore);
router.get('/search', authMiddleware, storeController.searchStores);

module.exports = router;
