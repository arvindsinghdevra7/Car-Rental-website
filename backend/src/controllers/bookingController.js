const Booking = require('../models/Booking');
const Car = require('../models/Car');

// Nayi booking banao (public)
const createBooking = async (req, res) => {
  try {
    const { carId, customerName, customerPhone, startDate, endDate } = req.body;

    // Car dhundho
    const car = await Car.findById(carId);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    if (!car.isAvailable) return res.status(400).json({ message: 'Car is not available ' });

    // Total price calculate karo
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const totalPrice = days * car.pricePerDay;

    // Booking save karo
    const booking = new Booking({
      car: carId,
      customerName,
      customerPhone,
      startDate,
      endDate,
      totalPrice
    });
    await booking.save();

    // Car ko unavailable mark karo
    car.isAvailable = false;
    await car.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Sabhi bookings laao (admin only)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate('car');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Booking status update karo (admin only)
const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(booking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createBooking, getAllBookings, updateBookingStatus };
