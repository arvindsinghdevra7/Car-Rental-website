const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const SeoData = require('../src/models/SeoData.js');

const update = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    const result = await SeoData.updateMany(
      { $or: [{ metaImage: '/og-image.png' }, { metaImage: 'og-image.png' }, { metaImage: { $exists: false } }] },
      { $set: { metaImage: '/og-image.jpg' } }
    );
    console.log(`Updated ${result.modifiedCount} SEO records to use og-image.jpg.`);

    process.exit(0);
  } catch (error) {
    console.error('Update Failed:', error);
    process.exit(1);
  }
};

update();
