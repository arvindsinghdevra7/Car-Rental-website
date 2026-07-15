const express = require('express');
const router = express.Router();
const {
  createSeoConfig,
  getAllSeoConfigs,
  getSeoBySlug,
  updateSeoConfig,
  deleteSeoConfig
} = require('../controllers/seoController');
const { protect, adminOnly, superAdminOnly } = require('../middleware/authMiddleware');

// Public lookup routes (accepts both GET with query param and POST with body)
router.get('/public', getSeoBySlug);
router.post('/public', getSeoBySlug);

// Admin-protected routes
router.get('/', protect, adminOnly, getAllSeoConfigs);
router.post('/', protect, superAdminOnly, createSeoConfig);
router.put('/:id', protect, superAdminOnly, updateSeoConfig);
router.delete('/:id', protect, superAdminOnly, deleteSeoConfig);

module.exports = router;
