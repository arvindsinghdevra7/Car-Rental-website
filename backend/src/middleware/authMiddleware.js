const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Firstly login' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Only admin can access' });
  }
  next();
};

const superAdminOnly = (req, res, next) => {
  const type = req.user.adminType || 'super'; // Fallback to super for legacy sessions
  if (req.user.role !== 'admin' || type !== 'super') {
    return res.status(403).json({ message: 'Access Denied: Super Admin permissions required' });
  }
  next();
};

module.exports = { protect, adminOnly, superAdminOnly };
