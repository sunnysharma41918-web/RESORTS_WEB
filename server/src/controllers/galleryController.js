const GalleryItem = require('../models/GalleryItem');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');

// @desc    Get all gallery items
// @route   GET /api/v1/gallery
// @access  Public
const getGalleryItems = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      return res.status(200).json({
        success: true,
        count: db.gallery.length,
        data: db.gallery,
      });
    }

    const items = await GalleryItem.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new gallery item
// @route   POST /api/v1/gallery
// @access  Private/Admin
const createGalleryItem = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      const id = `gal-${Date.now()}`;
      const newItem = { ...req.body, _id: id, id, createdAt: new Date().toISOString() };
      db.gallery.unshift(newItem);
      writeDB(db);
      return res.status(201).json({ success: true, data: newItem });
    }

    const item = await GalleryItem.create(req.body);

    res.status(201).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update gallery item
// @route   PUT /api/v1/gallery/:id
// @access  Private/Admin
const updateGalleryItem = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      const idx = db.gallery.findIndex((g) => g._id === req.params.id || g.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Gallery item not found' });
      }
      db.gallery[idx] = { ...db.gallery[idx], ...req.body };
      writeDB(db);
      return res.status(200).json({ success: true, data: db.gallery[idx] });
    }

    let item = await GalleryItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    item = await GalleryItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: item,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete gallery item
// @route   DELETE /api/v1/gallery/:id
// @access  Private/Admin
const deleteGalleryItem = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      const idx = db.gallery.findIndex((g) => g._id === req.params.id || g.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Gallery item not found' });
      }
      db.gallery.splice(idx, 1);
      writeDB(db);
      return res.status(200).json({ success: true, message: 'Gallery item removed', id: req.params.id });
    }

    const item = await GalleryItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Gallery item not found',
      });
    }

    await item.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Gallery item removed',
      id: req.params.id,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getGalleryItems,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
};
