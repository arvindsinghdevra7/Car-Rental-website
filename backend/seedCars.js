const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Car = require('./src/models/Car');

dotenv.config();

const vehicles = [
  { brand: 'Mahindra', model: 'Thar 4x4', category: 'SUV', pricePerDay: 3500, image: '/thar.webp', isAvailable: true },
  { brand: 'Maruti', model: 'Swift', category: 'Hatchback', pricePerDay: 1500, image: '/swift.webp', isAvailable: true },
  { brand: 'Hyundai', model: 'Creta', category: 'SUV', pricePerDay: 2500, image: '/creta.webp', isAvailable: true },
  { brand: 'Toyota', model: 'Fortuner', category: 'SUV', pricePerDay: 5000, image: '/fortuner.webp', isAvailable: true },
  { brand: 'Royal Enfield', model: 'Bullet 350', category: 'Bike', pricePerDay: 1000, image: '/bullet.webp', isAvailable: true },
  { brand: 'Royal Enfield', model: 'Hunter 350', category: 'Bike', pricePerDay: 900, image: '/hunter.webp', isAvailable: true },
  { brand: 'Honda', model: 'Activa 6G', category: 'Bike', pricePerDay: 400, image: '/activa.webp', isAvailable: true },
  { brand: 'Hero', model: 'Splendor Plus', category: 'Bike', pricePerDay: 350, image: '/splendor.webp', isAvailable: true }
];

const seedVehicles = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI is not defined in .env file!');
    }

    console.log('Connecting to database...');
    await mongoose.connect(mongoUri);
    console.log('Database connected successfully!');

    // Clear existing cars
    console.log('Clearing old vehicles data...');
    await Car.deleteMany({});

    // Seed new vehicles
    console.log('Inserting fresh fleet data with corrected image paths...');
    await Car.insertMany(vehicles);
    
    console.log('----------------------------------------------------');
    console.log('✅ Fleet database seeded successfully with 8 clean vehicles!');
    console.log('----------------------------------------------------');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error:', error.message);
    process.exit(1);
  }
};

seedVehicles();
