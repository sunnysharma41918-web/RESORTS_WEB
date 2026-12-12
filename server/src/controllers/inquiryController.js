const Inquiry = require('../models/Inquiry');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');
const { createCustomerNotification } = require('../services/notificationService');

// @desc    Create new inquiry (Guest Lead)
// @route   POST /api/v1/inquiries
// @access  Public
const createInquiry = async (req, res, next) => {
  try {
    const {
      guestName,
      name,
      email,
      phone,
      property,
      residence,
      occasion,
      budget,
      city,
      guestCount,
      guests,
      roomCount,
      eventDuration,
      eventDate,
      dates,
      preferredContact,
      message,
      notes,
      inquiryType,
    } = req.body;

    const payload = {
      guestName: guestName || name || 'Guest',
      email: email || '',
      phone: phone || '',
      property: property || residence || occasion || 'Celebration Booking',
      budget: budget || 'Custom Quote',
      city: city || 'India',
      guestCount: guestCount || guests || '',
      roomCount: roomCount || '',
      eventDuration: eventDuration || '',
      eventDate: eventDate || dates || '',
      preferredContact: preferredContact || 'WhatsApp Priority',
      message: message || notes || '',
      status: 'submitted',
      inquiryType: inquiryType || 'Stay Inquiry',
      customer: req.customer?._id || req.customer?.id || undefined,
      source: req.customer ? 'website' : 'website',
    };

    if (!isMongoReady()) {
      const db = readDB();
      const id = `inq-${Date.now()}`;
      const newInquiry = {
        ...payload,
        _id: id,
        id,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.inquiries.unshift(newInquiry);
      writeDB(db);
      return res.status(201).json({
        success: true,
        message: 'Inquiry received successfully. Our concierge will connect with you shortly.',
        data: newInquiry,
      });
    }

    const inquiry = await Inquiry.create(payload);

    res.status(201).json({
      success: true,
      message: 'Inquiry received successfully. Our concierge will connect with you shortly.',
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all inquiries
// @route   GET /api/v1/inquiries
// @access  Private/Admin
const getInquiries = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      return res.status(200).json({
        success: true,
        count: db.inquiries.length,
        data: db.inquiries,
      });
    }

    const inquiries = await Inquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single inquiry
// @route   GET /api/v1/inquiries/:id
// @access  Private/Admin
const getInquiryById = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      const inquiry = db.inquiries.find((i) => i._id === req.params.id || i.id === req.params.id);
      if (!inquiry) {
        return res.status(404).json({ success: false, message: 'Inquiry not found' });
      }
      return res.status(200).json({ success: true, data: inquiry });
    }

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
      });
    }

    res.status(200).json({
      success: true,
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update inquiry status
// @route   PATCH /api/v1/inquiries/:id/status
// @access  Private/Admin
const updateInquiryStatus = async (req, res, next) => {
  try {
    const { status, notes, adminNotes, customerResponse } = req.body;

    if (!isMongoReady()) {
      const db = readDB();
      const idx = db.inquiries.findIndex((i) => i._id === req.params.id || i.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Inquiry not found' });
      }
      if (status) db.inquiries[idx].status = status;
      if (notes !== undefined) db.inquiries[idx].notes = notes;
      if (adminNotes !== undefined) db.inquiries[idx].adminNotes = adminNotes;
      if (customerResponse !== undefined) db.inquiries[idx].customerResponse = customerResponse;
      db.inquiries[idx].updatedAt = new Date().toISOString();
      writeDB(db);
      if (db.inquiries[idx].customer) {
        await createCustomerNotification({
          customer: db.inquiries[idx].customer,
          type: 'inquiry',
          title: 'Inquiry status updated',
          message: `Your inquiry is now ${db.inquiries[idx].status}.`,
          link: '/account/dashboard/inquiries',
          metadata: {
            inquiryId: db.inquiries[idx]._id || db.inquiries[idx].id,
            status: db.inquiries[idx].status,
          },
        });
      }
      return res.status(200).json({
        success: true,
        message: `Inquiry marked as ${db.inquiries[idx].status}`,
        data: db.inquiries[idx],
      });
    }

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
      });
    }

    if (status) inquiry.status = status;
    if (notes !== undefined) inquiry.notes = notes;
    if (adminNotes !== undefined) inquiry.adminNotes = adminNotes;
    if (customerResponse !== undefined) inquiry.customerResponse = customerResponse;

    await inquiry.save();

    if (inquiry.customer) {
      await createCustomerNotification({
        customer: inquiry.customer,
        type: 'inquiry',
        title: 'Inquiry status updated',
        message: `Your inquiry is now ${status || inquiry.status}.`,
        link: `/account/dashboard/inquiries`,
        metadata: { inquiryId: inquiry._id.toString(), status: inquiry.status },
      });
    }

    res.status(200).json({
      success: true,
      message: `Inquiry marked as ${inquiry.status}`,
      data: inquiry,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete inquiry
// @route   DELETE /api/v1/inquiries/:id
// @access  Private/Admin
const deleteInquiry = async (req, res, next) => {
  try {
    if (!isMongoReady()) {
      const db = readDB();
      const idx = db.inquiries.findIndex((i) => i._id === req.params.id || i.id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Inquiry not found' });
      }
      db.inquiries.splice(idx, 1);
      writeDB(db);
      return res.status(200).json({
        success: true,
        message: 'Inquiry removed successfully',
        id: req.params.id,
      });
    }

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found',
      });
    }

    await inquiry.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Inquiry removed successfully',
      id: req.params.id,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiryStatus,
  deleteInquiry,
};
