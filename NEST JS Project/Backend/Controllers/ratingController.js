const Rating = require('../models/Rating');

class RatingController {
  async submitRating(req, res) {
    try {
      const { store_id, rating } = req.body;
      const user_id = req.user.userId;

      const ratingId = await Rating.createOrUpdate({
        user_id,
        store_id,
        rating
      });

      res.status(201).json({
        message: 'Rating submitted successfully',
        ratingId
      });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async getUserRatings(req, res) {
    try {
      const userId = req.user.userId;
      const ratings = await Rating.findByUserId(userId);
      res.json(ratings);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async getStoreRatings(req, res) {
    try {
      const ownerId = req.user.userId;
      const ratings = await Rating.findByStoreOwnerId(ownerId);
      res.json(ratings);
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }

  async getStoreAverageRating(req, res) {
    try {
      const ownerId = req.user.userId;
      const average = await Rating.getAverageByStoreOwner(ownerId);
      res.json({ averageRating: average });
    } catch (error) {
      res.status(500).json({ message: 'Server error', error: error.message });
    }
  }
}

module.exports = new RatingController();
