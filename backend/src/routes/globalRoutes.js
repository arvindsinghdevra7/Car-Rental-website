const express = require('express');
const router = express.Router();
const { getSettings, updateSettings } = require('../controllers/globalController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// GET /api/global → get global settings (public)
router.get('/', getSettings);

// PUT /api/global → update global settings (admin only)
router.put('/', protect, adminOnly, updateSettings);

module.exports = router;
