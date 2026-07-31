const TourPackage = require('../models/TourPackage');

// @desc    Get all tour packages
// @route   GET /api/tour-packages
// @access  Public
const getPackages = async (req, res) => {
  try {
    const packages = await TourPackage.find({}).sort({ createdAt: 1 });
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get a single tour package by slug
// @route   GET /api/tour-packages/:slug
// @access  Public
const getPackageBySlug = async (req, res) => {
  try {
    const pkg = await TourPackage.findOne({ slug: req.params.slug });
    if (pkg) {
      res.json(pkg);
    } else {
      res.status(404).json({ message: 'Tour Package not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get a single tour package by id
// @route   GET /api/tour-packages/id/:id
// @access  Private (Admin)
const getPackageById = async (req, res) => {
  try {
    const pkg = await TourPackage.findById(req.params.id);
    if (pkg) {
      res.json(pkg);
    } else {
      res.status(404).json({ message: 'Tour Package not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a tour package
// @route   POST /api/tour-packages
// @access  Private (Admin)
const createPackage = async (req, res) => {
  try {
    const { title, slug, heroImage, shortDescription, places } = req.body;

    const packageExists = await TourPackage.findOne({ slug });
    if (packageExists) {
      return res.status(400).json({ message: 'Tour Package with this slug already exists' });
    }

    const pkg = new TourPackage({
      title,
      slug,
      heroImage,
      shortDescription,
      places
    });

    const createdPackage = await pkg.save();
    res.status(201).json(createdPackage);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Update a tour package
// @route   PUT /api/tour-packages/id/:id
// @access  Private (Admin)
const updatePackage = async (req, res) => {
  try {
    const { title, slug, heroImage, shortDescription, places } = req.body;

    const pkg = await TourPackage.findById(req.params.id);

    if (pkg) {
      pkg.title = title || pkg.title;
      pkg.slug = slug || pkg.slug;
      pkg.heroImage = heroImage || pkg.heroImage;
      pkg.shortDescription = shortDescription || pkg.shortDescription;
      if (places) {
        pkg.places = places;
      }

      const updatedPackage = await pkg.save();
      res.json(updatedPackage);
    } else {
      res.status(404).json({ message: 'Tour Package not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

// @desc    Delete a tour package
// @route   DELETE /api/tour-packages/id/:id
// @access  Private (Admin)
const deletePackage = async (req, res) => {
  try {
    const pkg = await TourPackage.findById(req.params.id);

    if (pkg) {
      await TourPackage.deleteOne({ _id: pkg._id });
      res.json({ message: 'Tour Package removed' });
    } else {
      res.status(404).json({ message: 'Tour Package not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

module.exports = {
  getPackages,
  getPackageBySlug,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage
};
