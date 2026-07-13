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
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Public lookup endpoints
router.get('/public', getPublicBlogPosts);
router.get('/public/:slug', getPublicBlogDetails);

// Admin-protected operations
router.get('/', protect, adminOnly, getAllBlogPosts);
router.post('/', protect, adminOnly, createBlogPost);
router.put('/:id', protect, adminOnly, updateBlogPost);
router.delete('/:id', protect, adminOnly, deleteBlogPost);

module.exports = router;
