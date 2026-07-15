const express = require('express');
const router = express.Router();
const { register, login, getAllAdmins, updateAdminType, deleteAdmin } = require('../controllers/authController');
const { protect, superAdminOnly } = require('../middleware/authMiddleware');

// POST /api/auth/register → register new admin (Super Admin only)
router.post('/register', protect, superAdminOnly, register);

// POST /api/auth/login → login (open)
router.post('/login', login);

// Admin Management routes (Super Admin only)
router.get('/users', protect, superAdminOnly, getAllAdmins);
router.put('/users/:id', protect, superAdminOnly, updateAdminType);
router.delete('/users/:id', protect, superAdminOnly, deleteAdmin);

module.exports = router;
