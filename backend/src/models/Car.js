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
    enum: ['Sedan', 'SUV', 'MUV', 'Hatchback', 'Luxury', 'Bike'],
    required: true
  },
  pricePerDay: {
    type: Number,
    required: false
  },
  price12Hr: {
    type: Number
  },
  price24Hr: {
    type: Number
  },
  price3to6Days: {
    type: Number
  },
  price7PlusDays: {
    type: Number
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
