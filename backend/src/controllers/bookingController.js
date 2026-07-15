const Booking = require('../models/Booking');
const Car = require('../models/Car');
const sendEmail = require('../utils/sendEmail');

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

    // Send email alert to admin (runs in background, doesn't block API response)
    const emailOptions = {
      email: process.env.ADMIN_EMAIL || 'admin@parthrental.com',
      subject: `🚨 New Car Booking Request: ${booking.customerName}`,
      htmlContent: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e4e4e7; border-radius: 12px; padding: 24px; color: #18181b; background-color: #ffffff; margin: 0 auto;">
          <h2 style="color: #dc2626; border-bottom: 2px solid #f4f4f5; padding-bottom: 12px; margin-top: 0; text-align: center;">🚨 New Booking Received</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a; width: 40%;">Customer Name:</td>
              <td style="padding: 8px 0; font-weight: bold; color: #18181b;">${booking.customerName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a;">Phone Number:</td>
              <td style="padding: 8px 0; color: #18181b;">${booking.customerPhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a;">Vehicle Rented:</td>
              <td style="padding: 8px 0; font-weight: bold; color: #dc2626;">${booking.car ? `${booking.car.brand} ${booking.car.model}` : 'Generic Vehicle'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a;">Duration Slot:</td>
              <td style="padding: 8px 0; color: #18181b;">${booking.bookingDuration === '12h' ? '12 Hours' : booking.bookingDuration === '24h' ? '24 Hours' : 'Multi-Day'}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a;">Start Date:</td>
              <td style="padding: 8px 0; color: #18181b;">${new Date(booking.startDate).toDateString()} ${booking.pickupTime ? `@ ${booking.pickupTime}` : ''}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a;">End Date:</td>
              <td style="padding: 8px 0; color: #18181b;">${new Date(booking.endDate).toDateString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a;">Ride Type:</td>
              <td style="padding: 8px 0; color: #18181b; text-transform: uppercase;">${booking.bookingType}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a;">Delivery Option:</td>
              <td style="padding: 8px 0; color: #18181b; text-transform: uppercase;">${booking.deliveryOption}</td>
            </tr>
            ${booking.deliveryOption === 'delivery' && booking.deliveryAddress ? `
            <tr>
              <td style="padding: 8px 0; font-weight: bold; color: #71717a;">Delivery Address:</td>
              <td style="padding: 8px 0; color: #18181b;">${booking.deliveryAddress}</td>
            </tr>` : ''}
            <tr style="border-top: 1px solid #f4f4f5;">
              <td style="padding: 16px 0 8px 0; font-weight: bold; color: #71717a;">Estimated Total:</td>
              <td style="padding: 16px 0 8px 0; font-size: 18px; font-weight: bold; color: #059669;">₹${booking.totalPrice.toLocaleString('en-IN')}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding-top: 16px; border-top: 2px solid #f4f4f5; text-align: center;">
            <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/admin/dashboard/bookings" style="display: inline-block; background-color: #dc2626; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 14px;">Open Booking Dashboard</a>
          </div>
        </div>
      `
    };

    sendEmail(emailOptions);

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
