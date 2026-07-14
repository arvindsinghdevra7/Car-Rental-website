const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  car: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: true
  },
  customerName: {
    type: String,
    required: true
  },
  customerPhone: {
    type: String,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  totalPrice: {
    type: Number,
    required: true
  },
  bookingType: {
    type: String,
    enum: ['self-drive', 'with-driver'],
    default: 'self-drive'
  },
  bookingDuration: {
    type: String,
    enum: ['12h', '24h', 'custom'],
    default: 'custom'
  },
  pickupTime: {
    type: String,
    default: ''
  },
  deliveryOption: {
    type: String,
    enum: ['office', 'delivery'],
    default: 'office'
  },
  deliveryAddress: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
