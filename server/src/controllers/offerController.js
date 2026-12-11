const Offer = require('../models/Offer');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');

const HIDDEN_OFFER_TITLES = [
  'Corporate Leadership Conclave Privilege',
  'Royal Destination Wedding Package',
];

// @desc    Get all offers
// @route   GET /api/v1/offers
// @access  Public
const getOffers = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      const offers = db.offers.filter((o) => !HIDDEN_OFFER_TITLES.includes(o.title));
      return res.status(200).json({
        success: true,
        count: offers.length,
        data: offers,
      });
    }

    const offers = await Offer.find({
      title: { $nin: HIDDEN_OFFER_TITLES },
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: offers.length,
      data: offers,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single offer
// @route   GET /api/v1/offers/:id
// @access  Public
const getOfferById = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      const offer = db.offers.find((o) => o._id === req.params.id || o.id === req.params.id);
      if (!offer) {
        return res.status(404).json({ success: false, message: 'Offer not found' });
      }
      return res.status(200).json({ success: true, data: offer });
    }

    const offer = await Offer.findById(req.params.id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found',
      });
    }

    res.status(200).json({
      success: true,
      data: offer,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new offer
// @route   POST /api/v1/offers
// @access  Private/Admin
const createOffer = async (req, res, next) => {
  try {
    const inclusions = Array.isArray(req.body.inclusions)
      ? req.body.inclusions
      : (req.body.inclusions || '').split(',').map((s) => s.trim()).filter(Boolean);

    if (!isMongoReady()) {
      const db = readDB();
      const id = `offer-${Date.now()}`;
      const newOffer = {
        ...req.body,
        _id: id,
        id,
        inclusions,
        createdAt: new Date().toISOString(),
      };
      db.offers.unshift(newOffer);
      writeDB(db);
      return res.status(201).json({ success: true, data: newOffer });
    }

    const offer = await Offer.create({
      ...req.body,
      inclusions,
    });

    res.status(201).json({
      success: true,
      data: offer,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update offer
// @route   PUT /api/v1/offers/:id
// @access  Private/Admin
const updateOffer = async (req, res, next) => {
  try {
    const payload = {
      ...req.body,
      inclusions: Array.isArray(req.body.inclusions)
        ? req.body.inclusions
        : (req.body.inclusions || '').split(',').map((s) => s.trim()).filter(Boolean),
    };

    if (!isMongoReady()) {
      const db = readDB();
      const idx = db.offers.findIndex((o) => o._id === req.params.id || o.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Offer not found' });
      }
      db.offers[idx] = { ...db.offers[idx], ...payload };
      writeDB(db);
      return res.status(200).json({ success: true, data: db.offers[idx] });
    }

    let offer = await Offer.findById(req.params.id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found',
      });
    }

    offer = await Offer.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: offer,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete offer
// @route   DELETE /api/v1/offers/:id
// @access  Private/Admin
const deleteOffer = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      const idx = db.offers.findIndex((o) => o._id === req.params.id || o.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Offer not found' });
      }
      db.offers.splice(idx, 1);
      writeDB(db);
      return res.status(200).json({ success: true, message: 'Offer removed', id: req.params.id });
    }

    const offer = await Offer.findById(req.params.id);

    if (!offer) {
      return res.status(404).json({
        success: false,
        message: 'Offer not found',
      });
    }

    await offer.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Offer removed',
      id: req.params.id,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOffers,
  getOfferById,
  createOffer,
  updateOffer,
  deleteOffer,
};
