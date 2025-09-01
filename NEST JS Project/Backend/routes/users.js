const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { userValidationRules, validate } = require('../middleware/validation');

router.get('/dashboard-stats', authMiddleware, roleMiddleware(['admin']), userController.getDashboardStats);
router.get('/', authMiddleware, roleMiddleware(['admin']), userController.getAllUsers);
router.post('/', authMiddleware, roleMiddleware(['admin']), userValidationRules(), validate, userController.createUser);
router.get('/:id', authMiddleware, roleMiddleware(['admin']), userController.getUserById);

module.exports = router;
