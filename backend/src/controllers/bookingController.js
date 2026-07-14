const Booking = require('../models/Booking');
const Car = require('../models/Car');

// Create new booking (public)
const createBooking = async (req, res) => {
  try {
    const { 
      car: carId, 
      customerName, 
      customerPhone, 
      startDate, 
      endDate, 
      bookingType,
      bookingDuration,
      pickupTime,
      deliveryOption,
      deliveryAddress
    } = req.body;

    if (!carId) return res.status(400).json({ message: 'Vehicle ID is required' });
    if (!customerName) return res.status(400).json({ message: 'Customer name is required' });
    if (!customerPhone) return res.status(400).json({ message: 'Customer phone is required' });
    if (!startDate || !endDate) return res.status(400).json({ message: 'Start and end dates are required' });

    // Find the car
    const carDoc = await Car.findById(carId);
    if (!carDoc) return res.status(404).json({ message: 'Car not found' });

    let totalPrice = 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    let days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    // Handle flexible pricing logic
    if (bookingDuration === '12h') {
      totalPrice = carDoc.price12Hr || carDoc.pricePerDay * 0.7;
      if (bookingType === 'with-driver') {
        totalPrice += 500;
      }
    } else if (bookingDuration === '24h') {
      totalPrice = carDoc.price24Hr || carDoc.pricePerDay;
      if (bookingType === 'with-driver') {
        totalPrice += 500;
      }
    } else {
      // Multi-Day Booking (custom duration)
      if (days <= 0) {
        days = 1;
      }

      let dayRate = carDoc.price24Hr || carDoc.pricePerDay;
      if (days >= 3 && days < 7) {
        dayRate = carDoc.price3to6Days || carDoc.price24Hr || carDoc.pricePerDay;
      } else if (days >= 7) {
        dayRate = carDoc.price7PlusDays || carDoc.price24Hr || carDoc.pricePerDay;
      }

      totalPrice = days * dayRate;
      if (bookingType === 'with-driver') {
        totalPrice += days * 500;
      }
    }

    // Save booking
    const booking = new Booking({
      car: carId,
      customerName,
      customerPhone,
      startDate,
      endDate,
      totalPrice,
      bookingType: bookingType || 'self-drive',
      bookingDuration: bookingDuration || 'custom',
      pickupTime: pickupTime || '',
      deliveryOption: deliveryOption || 'office',
      deliveryAddress: deliveryAddress || ''
    });
    await booking.save();

    // Populate car info in response
    await booking.populate('car');

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all bookings (admin only)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('car')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update booking status (admin only)
const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    ).populate('car');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete booking (admin only)
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json({ message: 'Booking deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, getAllBookings, updateBookingStatus, deleteBooking };
