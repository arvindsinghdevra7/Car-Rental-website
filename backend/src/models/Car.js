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
  isAvailable: {
    type: Boolean,
    default: true
  },
  image: {
    type: String
  }
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
