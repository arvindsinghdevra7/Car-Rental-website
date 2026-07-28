const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register
const register = async (req, res) => {
  try {
    const { name, email, password, role, adminType } = req.body;

    // Check karo email pehle se hai ya nahi
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // User banao (password auto-encrypt hoga model mein)
    const user = new User({ 
      name, 
      email, 
      password, 
      role: role || 'admin', 
      adminType: role === 'admin' ? (adminType || 'sub') : (adminType || 'sub') // default to sub admin if not specified for admins
    });
    await user.save();

    res.status(201).json({ message: 'Admin user registered successfully', user: { id: user._id, name: user.name, role: user.role, adminType: user.adminType } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // User dhundho
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    // Password check karo
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    // JWT Token banao
    const token = jwt.sign(
      { id: user._id, role: user.role, adminType: user.adminType },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user._id, name: user.name, role: user.role, adminType: user.adminType } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all admin users (for super admin list)
const getAllAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: 'admin' }).select('-password').sort({ createdAt: -1 });
    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Admin Type (super/sub)
const updateAdminType = async (req, res) => {
  try {
    const { adminType } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { adminType },
      { returnDocument: 'after' }
    ).select('-password');
    if (!user) return res.status(404).json({ message: 'Admin not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Admin User
const deleteAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'Admin not found' });
    
    // Prevent self deletion
    if (user._id.toString() === req.user.id.toString()) {
      return res.status(400).json({ message: 'You cannot delete yourself!' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Admin deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, login, getAllAdmins, updateAdminType, deleteAdmin };
