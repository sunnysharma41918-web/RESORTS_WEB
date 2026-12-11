const Setting = require('../models/Setting');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');

// @desc    Get site settings
// @route   GET /api/v1/settings
// @access  Public
const getSettings = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      return res.status(200).json({
        success: true,
        data: db.settings,
      });
    }

    let setting = await Setting.findOne({ key: 'global_site_settings' });

    if (!setting) {
      setting = await Setting.create({ key: 'global_site_settings' });
    }

    res.status(200).json({
      success: true,
      data: setting,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update site settings
// @route   PUT /api/v1/settings
// @access  Private/Admin
const updateSettings = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      if (req.body.siteConfig) {
        db.settings.siteConfig = { ...db.settings.siteConfig, ...req.body.siteConfig };
      }
      if (req.body.contactInfo) {
        db.settings.contactInfo = { ...db.settings.contactInfo, ...req.body.contactInfo };
      }
      writeDB(db);
      return res.status(200).json({
        success: true,
        message: 'Global settings updated successfully',
        data: db.settings,
      });
    }

    let setting = await Setting.findOne({ key: 'global_site_settings' });

    if (!setting) {
      setting = await Setting.create({
        key: 'global_site_settings',
        ...req.body,
      });
    } else {
      if (req.body.siteConfig) {
        setting.siteConfig = { ...setting.siteConfig.toObject(), ...req.body.siteConfig };
      }
      if (req.body.contactInfo) {
        setting.contactInfo = { ...setting.contactInfo.toObject(), ...req.body.contactInfo };
      }
      await setting.save();
    }

    res.status(200).json({
      success: true,
      message: 'Global settings updated successfully',
      data: setting,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSettings,
  updateSettings,
};
