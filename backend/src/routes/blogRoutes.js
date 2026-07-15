const express = require('express');
const router = express.Router();
const {
  createBlogPost,
  getAllBlogPosts,
  updateBlogPost,
  deleteBlogPost,
  getPublicBlogPosts,
  getPublicBlogDetails
} = require('../controllers/blogController');
const { protect, adminOnly, superAdminOnly } = require('../middleware/authMiddleware');

// Public lookup endpoints
router.get('/public', getPublicBlogPosts);
router.get('/public/:slug', getPublicBlogDetails);

// Admin-protected operations
router.get('/', protect, adminOnly, getAllBlogPosts);
router.post('/', protect, superAdminOnly, createBlogPost);
router.put('/:id', protect, superAdminOnly, updateBlogPost);
router.delete('/:id', protect, superAdminOnly, deleteBlogPost);

module.exports = router;
