const mongoose = require('mongoose');

const placeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: { type: String, required: true }
}, { _id: false });

const tourPackageSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  heroImage: { type: String, required: true },
  shortDescription: { type: String, required: true },
  places: [placeSchema]
}, { timestamps: true });

module.exports = mongoose.model('TourPackage', tourPackageSchema);
