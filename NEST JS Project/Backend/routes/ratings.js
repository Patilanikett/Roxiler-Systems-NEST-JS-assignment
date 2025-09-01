const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { ratingValidationRules, validate } = require('../middleware/validation');

router.post('/', authMiddleware, roleMiddleware(['user']), ratingValidationRules(), validate, ratingController.submitRating);
router.get('/my-ratings', authMiddleware, roleMiddleware(['user']), ratingController.getUserRatings);
router.get('/store-ratings', authMiddleware, roleMiddleware(['store_owner']), ratingController.getStoreRatings);
router.get('/store-average', authMiddleware, roleMiddleware(['store_owner']), ratingController.getStoreAverageRating);

module.exports = router;
