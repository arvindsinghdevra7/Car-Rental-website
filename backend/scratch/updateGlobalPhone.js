const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' });
const GlobalSettings = require('../src/models/GlobalSettings');

const updatePhone = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    const result = await GlobalSettings.updateMany(
      {},
      { $set: { phone: '+91 93523 35772' } }
    );
    console.log(`Updated ${result.modifiedCount} settings records.`);
    process.exit(0);
  } catch (error) {
    console.error('Update Failed:', error);
    process.exit(1);
  }
};

updatePhone();
