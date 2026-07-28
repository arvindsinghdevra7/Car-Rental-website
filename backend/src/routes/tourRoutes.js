const express = require('express');
const router = express.Router();
const {
  getTours,
  getTourBySlug,
  getTourById,
  createTour,
  updateTour,
  deleteTour
} = require('../controllers/tourController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getTours)
  .post(protect, createTour);

router.route('/:slug')
  .get(getTourBySlug);

router.route('/id/:id')
  .get(protect, getTourById)
  .put(protect, updateTour)
  .delete(protect, deleteTour);

module.exports = router;
