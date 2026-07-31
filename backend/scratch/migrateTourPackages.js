const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const TourPackage = require('../src/models/TourPackage.js');

const migrate = async () => {
  try {
    const { tourPackagesData } = await import('../../website/src/data/tourPackages.js');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Clear existing
    await TourPackage.deleteMany({});
    console.log('Cleared existing Tour Packages');

    // Insert new
    for (const pkg of tourPackagesData) {
      const newPkg = new TourPackage({
        title: pkg.title,
        slug: pkg.slug,
        heroImage: pkg.heroImage,
        shortDescription: pkg.shortDescription,
        places: pkg.places
      });
      await newPkg.save();
      console.log(`Saved: ${pkg.title}`);
    }

    console.log('Migration Completed Successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Migration Failed:', error);
    process.exit(1);
  }
};

migrate();
