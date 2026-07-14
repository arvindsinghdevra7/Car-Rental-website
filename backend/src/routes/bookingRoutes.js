const express = require('express');
const router = express.Router();
const { createBooking, getAllBookings, updateBookingStatus, deleteBooking } = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// POST /api/bookings → nayi booking (public - koi bhi kar sakta hai)
router.post('/', createBooking);

// GET /api/bookings → sabhi bookings (sirf admin)
router.get('/', protect, adminOnly, getAllBookings);

// PUT /api/bookings/:id → status update (sirf admin)
router.put('/:id', protect, adminOnly, updateBookingStatus);

// DELETE /api/bookings/:id → delete booking (sirf admin)
router.delete('/:id', protect, adminOnly, deleteBooking);

module.exports = router;
