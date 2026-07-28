const mongoose = require('mongoose');

const itinerarySchema = new mongoose.Schema({
  time: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, required: true }
}, { _id: false });

const tourSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  duration: { type: String, required: true },
  price: { type: String, required: true },
  priceNote: { type: String, default: 'Starting price for Sedan (4 Seater)' },
  image: { type: String, required: true },
  imagePosition: { type: String, default: 'object-center' },
  shortDescription: { type: String, required: true },
  overview: { type: String, required: true },
  highlights: [{ type: String }],
  itinerary: [itinerarySchema]
}, { timestamps: true });

module.exports = mongoose.model('Tour', tourSchema);
