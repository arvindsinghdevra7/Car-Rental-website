const Tour = require('../models/Tour');

// @desc    Get all tours
// @route   GET /api/tours
// @access  Public
exports.getTours = async (req, res) => {
  try {
    const tours = await Tour.find().sort({ createdAt: 1 });
    res.json(tours);
  } catch (error) {
    console.error('Error fetching tours:', error);
    res.status(500).json({ message: 'Server error fetching tours' });
  }
};

// @desc    Get tour by slug
// @route   GET /api/tours/:slug
// @access  Public
exports.getTourBySlug = async (req, res) => {
  try {
    const tour = await Tour.findOne({ slug: req.params.slug });
    if (!tour) return res.status(404).json({ message: 'Tour not found' });
    res.json(tour);
  } catch (error) {
    console.error('Error fetching tour:', error);
    res.status(500).json({ message: 'Server error fetching tour' });
  }
};

// @desc    Get tour by ID
// @route   GET /api/tours/id/:id
// @access  Admin
exports.getTourById = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) return res.status(404).json({ message: 'Tour not found' });
    res.json(tour);
  } catch (error) {
    console.error('Error fetching tour by ID:', error);
    res.status(500).json({ message: 'Server error fetching tour' });
  }
};

// @desc    Create a tour
// @route   POST /api/tours
// @access  Admin
exports.createTour = async (req, res) => {
  try {
    const { title, slug } = req.body;
    
    const existingTour = await Tour.findOne({ slug });
    if (existingTour) return res.status(400).json({ message: 'Tour with this slug already exists' });

    const tour = await Tour.create(req.body);
    res.status(201).json(tour);
  } catch (error) {
    console.error('Error creating tour:', error);
    res.status(500).json({ message: 'Server error creating tour' });
  }
};

// @desc    Update a tour
// @route   PUT /api/tours/:id
// @access  Admin
exports.updateTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) return res.status(404).json({ message: 'Tour not found' });

    if (req.body.slug && req.body.slug !== tour.slug) {
      const existingSlug = await Tour.findOne({ slug: req.body.slug });
      if (existingSlug) return res.status(400).json({ message: 'Slug already in use by another tour' });
    }

    const updatedTour = await Tour.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
    res.json(updatedTour);
  } catch (error) {
    console.error('Error updating tour:', error);
    res.status(500).json({ message: 'Server error updating tour' });
  }
};

// @desc    Delete a tour
// @route   DELETE /api/tours/:id
// @access  Admin
exports.deleteTour = async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) return res.status(404).json({ message: 'Tour not found' });

    await tour.deleteOne();
    res.json({ message: 'Tour removed' });
  } catch (error) {
    console.error('Error deleting tour:', error);
    res.status(500).json({ message: 'Server error deleting tour' });
  }
};
