const mongoose = require('mongoose');

const globalSettingsSchema = new mongoose.Schema({
  phone: {
    type: String,
    default: '+91 93523 35772'
  },
  timings: {
    type: String,
    default: 'Monday - Saturday: 09:00 AM - 08:00 PM'
  },
  email: {
    type: String,
    default: 'Parthrentalsudaipur@gmail.com'
  },
  address: {
    type: String,
    default: '6, Chittor Rd, Before Transport Nagar, Adarsh Nagar, Nakoda Nagar, Udaipur, Rajasthan 313001'
  },
  facebookUrl: {
    type: String,
    default: 'https://facebook.com'
  },
  instagramUrl: {
    type: String,
    default: 'https://instagram.com'
  },
  youtubeUrl: {
    type: String,
    default: 'https://youtube.com'
  },
  whatsappNumber: {
    type: String,
    default: '919352335772'
  },
  whatsappTooltip: {
    type: String,
    default: 'Chat with our Rajasthan Tour Expert!'
  },
  whatsappMessage: {
    type: String,
    default: 'Hello! I am planning a trip and would like to inquire about booking a vehicle.'
  },
  minAgeCar: {
    type: Number,
    default: 21
  },
  minAgeBike: {
    type: Number,
    default: 18
  },
  securityDepositTerms: {
    type: String,
    default: 'Security deposit varies based on vehicle class. Refundable immediately upon drop-off subject to inspection.'
  },
  fuelPolicyTerms: {
    type: String,
    default: 'Fuel is provided on a Same-to-Same basis. Refund calculations apply on lower fuel return states.'
  }
}, { timestamps: true });

module.exports = mongoose.model('GlobalSettings', globalSettingsSchema);
