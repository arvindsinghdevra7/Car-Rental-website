const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const Car = require('../src/models/Car.js');

const update = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    const result = await Car.updateMany(
      { category: 'Bike' },
      { $set: { seats: 2 } }
    );
    console.log(`Updated ${result.modifiedCount} bikes to have 2 seats.`);
    process.exit(0);
  } catch (error) {
    console.error('Update Failed:', error);
    process.exit(1);
  }
};

update();
