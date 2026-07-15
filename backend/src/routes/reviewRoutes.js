const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

// Public routes
router.get('/public', reviewController.getPublicReviews);

// Protected Admin routes
router.route('/')
  .get(protect, reviewController.getAllReviews)
  .post(protect, reviewController.createReview);

router.route('/:id')
  .put(protect, reviewController.updateReview)
  .delete(protect, reviewController.deleteReview);

module.exports = router;
