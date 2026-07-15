const express = require('express');
const router = express.Router();
const {
  createContact,
  getAllContacts,
  updateContactStatus,
  deleteContact
} = require('../controllers/contactController');
const { protect, adminOnly, superAdminOnly } = require('../middleware/authMiddleware');

// POST /api/contacts → submit query (public)
router.post('/', createContact);

// GET /api/contacts → get all queries (admin only)
router.get('/', protect, adminOnly, getAllContacts);

// PUT /api/contacts/:id → update status (admin only)
router.put('/:id', protect, adminOnly, updateContactStatus);

// DELETE /api/contacts/:id → delete message (admin only)
router.delete('/:id', protect, superAdminOnly, deleteContact);

module.exports = router;
