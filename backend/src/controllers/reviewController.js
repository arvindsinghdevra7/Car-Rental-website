const Review = require('../models/Review');

// @desc    Get all active reviews (Public)
// @route   GET /api/reviews/public
exports.getPublicReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ isActive: true }).sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all reviews (Admin)
// @route   GET /api/reviews
exports.getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create a new review (Admin)
// @route   POST /api/reviews
exports.createReview = async (req, res) => {
  try {
    const { name, role, carRented, rating, text, isActive } = req.body;
    const newReview = await Review.create({
      name,
      role,
      carRented,
      rating,
      text,
      isActive: isActive !== undefined ? isActive : true
    });
    res.status(201).json(newReview);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update a review (Admin)
// @route   PUT /api/reviews/:id
exports.updateReview = async (req, res) => {
  try {
    const { name, role, carRented, rating, text, isActive } = req.body;
    const updatedReview = await Review.findByIdAndUpdate(
      req.params.id,
      { name, role, carRented, rating, text, isActive },
      { returnDocument: 'after', runValidators: true }
    );
    if (!updatedReview) return res.status(404).json({ message: 'Review not found' });
    res.status(200).json(updatedReview);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete a review (Admin)
// @route   DELETE /api/reviews/:id
exports.deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    res.status(200).json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
