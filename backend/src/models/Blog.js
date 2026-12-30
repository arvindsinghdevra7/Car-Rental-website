const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
  blogTitle: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    required: true,
    trim: true,
    unique: true
  },
  subtitle: {
    type: String,
    trim: true
  },
  featureImage: {
    type: String,
    required: true
  },
  blogContent: {
    type: String,
    required: true // Raw HTML content from Lexical editor
  },
  author: {
    type: String,
    default: 'Parth Rental'
  },
  authorDescription: {
    type: String,
    trim: true
  },
  position: {
    type: String,
    trim: true
  },
  publishedDate: {
    type: Date,
    default: Date.now
  },
  scheduledAt: {
    type: Date,
    default: null  // If set, blog goes live on this date automatically
  },
  status: {
    type: String,
    enum: ['publish', 'unpublish', 'scheduled'],
    default: 'publish'
  },
  featured: {
    type: Boolean,
    default: false
  },
  category: {
    type: String,
    default: 'Travel'
  },
  metaTitle: {
    type: String,
    maxlength: 70,
    trim: true
  },
  metaDescription: {
    type: String,
    maxlength: 160,
    trim: true
  },
  keywords: {
    type: [String],
    default: []
  },
  tags: {
    type: [String],
    default: []
  },
  faqs: [{
    question: { type: String, trim: true },
    answer: { type: String, trim: true }
  }],
  indexNoindex: {
    type: Boolean,
    default: true
  },
  followNofollow: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Blog', blogSchema);

