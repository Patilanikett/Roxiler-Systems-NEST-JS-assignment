const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware } = require('../middleware/auth');
const { userValidationRules, passwordValidationRules, validate } = require('../middleware/validation');

router.post('/login', authController.login);
router.post('/register', userValidationRules(), validate, authController.register);
router.put('/change-password', authMiddleware, passwordValidationRules(), validate, authController.changePassword);

module.exports = router;
