const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');

// Load environment variables (.env file)
dotenv.config();

const createAdminUser = async () => {
  try {
    // Database connection URI checks
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI is not defined in .env file!');
    }

    console.log('Connecting to MongoDB database...');
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected successfully!');

    // -----------------------------------------------------------
    // ✍️ EDIT THESE VALUES TO SET YOUR OWN EMAIL & PASSWORD!
    // -----------------------------------------------------------
    const targetEmail = 'admin@parthrental.com';
    const targetPassword = 'admin1234';
    const targetName = 'Admin Jaswant';
    // -----------------------------------------------------------

    // Step 1: Clear any existing admin accounts to ensure ONLY ONE exists
    console.log('Clearing old admin accounts from database...');
    await User.deleteMany({ role: 'admin' });

    // Step 2: Create and save your custom administrator account
    const adminUser = new User({
      name: targetName,
      email: targetEmail,
      password: targetPassword, // Model hook will hash this password automatically before saving
      role: 'admin',
    });

    await adminUser.save();
    console.log('----------------------------------------------------');
    console.log('✅ Custom Administrator Account Created Successfully!');
    console.log(`📧 Login Email: ${targetEmail}`);
    console.log(`🔑 Login Password: ${targetPassword}`);
    console.log('----------------------------------------------------');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating Admin User:', error.message);
    process.exit(1);
  }
};

createAdminUser();
