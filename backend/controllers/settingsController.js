import Settings from '../models/Settings.js';

// @desc    Get website settings
// @route   GET /api/settings
// @access  Public
export const getSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne({});
    if (!settings) {
      // Auto-create default settings document if it doesn't exist
      settings = await Settings.create({});
    }
    // Return settings along with the Web3Forms key from .env (for client-side submission)
    return res.status(200).json({ 
      settings,
      web3FormsKey: process.env.Web3 || process.env.WEB3 || process.env.WEB3_FORMS_KEY || ''
    });
  } catch (error) {
    return res.status(500).json({ message: 'Error retrieving settings', error: error.message });
  }
};

// @desc    Update website settings
// @route   PUT /api/settings
// @access  Private/Admin
export const updateSettings = async (req, res) => {
  try {
    let settings = await Settings.findOne({});
    if (!settings) {
      settings = new Settings(req.body);
    } else {
      // Update values
      if (req.body.homepage) settings.homepage = { ...settings.homepage, ...req.body.homepage };
      if (req.body.socialLinks) settings.socialLinks = { ...settings.socialLinks, ...req.body.socialLinks };
      if (req.body.seo) settings.seo = { ...settings.seo, ...req.body.seo };
      if (req.body.theme) settings.theme = { ...settings.theme, ...req.body.theme };
    }

    await settings.save();
    return res.status(200).json({ message: 'Settings updated successfully', settings });
  } catch (error) {
    return res.status(400).json({ message: 'Error updating settings', error: error.message });
  }
};
