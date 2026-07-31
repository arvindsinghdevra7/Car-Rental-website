const mongoose = require('mongoose');

const seoDataSchema = new mongoose.Schema({
  metaTitle: {
    type: String,
    required: true,
    maxlength: 70,
    trim: true
  },
  metaDescription: {
    type: String,
    required: true,
    maxlength: 1000,
    trim: true
  },
  metaImage: {
    type: String,
    default: '/og-image.jpg' // Default social sharing image path
  },
  keywords: {
    type: [String],
    default: []
  },
  indexNoindex: {
    type: Boolean,
    default: true // Default is index
  },
  followNofollow: {
    type: Boolean,
    default: true // Default is follow
  },
  schemaType: {
    type: [String],
    enum: [
      'WebSite',
      'WebPage',
      'LocalBusiness',
      'Organization',
      'FAQPage',
      'BreadcrumbList',
      'Service',
      'PostalAddress',
      'ContactPage',
      'AboutPage'
    ],
    default: ['WebPage']
  },
  targetSlug: {
    type: String,
    required: true,
    trim: true,
    unique: true // Ensure one SEO profile per URL path/slug
  }
}, { timestamps: true });

module.exports = mongoose.model('SeoData', seoDataSchema);
