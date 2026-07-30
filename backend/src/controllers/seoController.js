const SeoData = require('../models/SeoData');

// Create new SEO profile (admin only)
const createSeoConfig = async (req, res) => {
  try {
    const { targetSlug, metaTitle, metaDescription, metaImage, keywords, indexNoindex, followNofollow, schemaType } = req.body;

    if (!targetSlug || !metaTitle || !metaDescription) {
      return res.status(400).json({ message: 'targetSlug, metaTitle, and metaDescription are required.' });
    }

    // Check if slug config already exists
    const exists = await SeoData.findOne({ targetSlug });
    if (exists) {
      return res.status(400).json({ message: 'An SEO profile for this URL path already exists.' });
    }

    const config = new SeoData({
      targetSlug,
      metaTitle,
      metaDescription,
      metaImage: metaImage || '/og-image.jpg',
      keywords: keywords || [],
      indexNoindex: indexNoindex !== false,
      followNofollow: followNofollow !== false,
      schemaType: schemaType || ['WebPage']
    });

    const saved = await config.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all SEO configs (admin only)
const getAllSeoConfigs = async (req, res) => {
  try {
    const configs = await SeoData.find().sort({ targetSlug: 1 });
    res.json(configs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Fetch SEO details by target slug (public lookup)
const getSeoBySlug = async (req, res) => {
  try {
    // Check both query param and post body
    const targetSlug = req.query.slug || req.body.targetSlug;

    if (!targetSlug) {
      return res.status(400).json({ message: 'URL targetSlug parameter is required.' });
    }

    const config = await SeoData.findOne({ targetSlug });
    if (!config) {
      return res.status(404).json({ message: 'SEO profile not found for this path.' });
    }

    res.json(config);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update SEO configuration (admin only)
const updateSeoConfig = async (req, res) => {
  try {
    const { metaTitle, metaDescription, metaImage, keywords, indexNoindex, followNofollow, schemaType, targetSlug } = req.body;

    const config = await SeoData.findById(req.params.id);
    if (!config) {
      return res.status(404).json({ message: 'SEO configuration profile not found.' });
    }

    // Update fields
    if (targetSlug) config.targetSlug = targetSlug;
    if (metaTitle) config.metaTitle = metaTitle;
    if (metaDescription) config.metaDescription = metaDescription;
    if (metaImage !== undefined) config.metaImage = metaImage;
    if (keywords) config.keywords = keywords;
    if (indexNoindex !== undefined) config.indexNoindex = indexNoindex;
    if (followNofollow !== undefined) config.followNofollow = followNofollow;
    if (schemaType) config.schemaType = schemaType;

    const updated = await config.save();
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete SEO configuration (admin only)
const deleteSeoConfig = async (req, res) => {
  try {
    const config = await SeoData.findByIdAndDelete(req.params.id);
    if (!config) {
      return res.status(404).json({ message: 'SEO configuration profile not found.' });
    }
    res.json({ message: 'SEO configuration deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createSeoConfig,
  getAllSeoConfigs,
  getSeoBySlug,
  updateSeoConfig,
  deleteSeoConfig
};
