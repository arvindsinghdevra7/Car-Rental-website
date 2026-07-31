const express = require('express');
const router = express.Router();
const {
  getPackages,
  getPackageBySlug,
  getPackageById,
  createPackage,
  updatePackage,
  deletePackage
} = require('../controllers/tourPackageController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(getPackages)
  .post(protect, createPackage);

router.route('/:slug')
  .get(getPackageBySlug);

router.route('/id/:id')
  .get(protect, getPackageById)
  .put(protect, updatePackage)
  .delete(protect, deletePackage);

module.exports = router;
