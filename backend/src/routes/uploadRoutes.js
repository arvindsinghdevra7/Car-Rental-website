const express = require('express');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

console.log("CLOUDINARY CONFIG LOADED:", {
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY ? "***" : "MISSING",
});

// Configure Multer (memory storage for stream upload)
const storage = multer.memoryStorage();
const upload = multer({ storage });

const { protect, adminOnly } = require('../middleware/authMiddleware');

// POST /api/upload (Protected - Admin only)
router.post('/', protect, adminOnly, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }

  // Convert buffer to base64 string for direct upload without streamifier
  const b64 = Buffer.from(req.file.buffer).toString("base64");
  let dataURI = "data:" + req.file.mimetype + ";base64," + b64;

  cloudinary.uploader.upload(dataURI, { folder: 'parth_rental' }, (error, result) => {
    if (error) {
      console.error('Cloudinary upload error:', error);
      return res.status(500).json({ message: 'Error uploading image to Cloudinary' });
    }
    res.status(200).json({ url: result.secure_url });
  });
});

module.exports = router;
