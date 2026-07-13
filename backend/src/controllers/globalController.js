const GlobalSettings = require('../models/GlobalSettings');

// Get global settings (Public API - accessible to everyone)
const getSettings = async (req, res) => {
  try {
    let settings = await GlobalSettings.findOne();
    
    // If no settings exist yet, create default entry
    if (!settings) {
      settings = new GlobalSettings({});
      await settings.save();
    }
    
    res.json(settings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update global settings (Private API - Admin Only)
const updateSettings = async (req, res) => {
  try {
    let settings = await GlobalSettings.findOne();
    
    if (!settings) {
      settings = new GlobalSettings(req.body);
    } else {
      // Merge req.body fields into settings
      Object.assign(settings, req.body);
    }
    
    await settings.save();
    res.json(settings);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getSettings, updateSettings };
