const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  brand: {
    type: String,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Bike'],
    required: true
  },
  pricePerDay: {
    type: Number,
    required: true
  },
  transmission: {
    type: String,
    enum: ['Manual', 'Automatic'],
    default: 'Manual'
  },
  fuel: {
    type: String,
    enum: ['Petrol', 'Diesel', 'Electric', 'CNG'],
    default: 'Petrol'
  },
  seats: {
    type: Number,
    default: 5
  },
  isAvailable: {
    type: Boolean,
    default: true
  },
  image: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
