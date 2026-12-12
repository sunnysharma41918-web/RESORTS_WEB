const Inquiry = require('../models/Inquiry');
const { readDB, isMongoReady } = require('../data/localStore');

function customerId(customer) {
  return customer._id || customer.id;
}

async function getCustomerInquiries(req, res, next) {
  try {
    const id = customerId(req.customer);
    let inquiries;
    if (isMongoReady()) {
      inquiries = await Inquiry.find({ customer: id }).sort({ createdAt: -1 });
    } else {
      const db = readDB();
      inquiries = db.inquiries
        .filter((item) => item.customer === id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries,
    });
  } catch (error) {
    next(error);
  }
}

async function getCustomerInquiryById(req, res, next) {
  try {
    const id = customerId(req.customer);
    let inquiry;
    if (isMongoReady()) {
      inquiry = await Inquiry.findOne({ _id: req.params.id, customer: id });
    } else {
      const db = readDB();
      inquiry = db.inquiries.find(
        (item) =>
          item.customer === id &&
          (item._id === req.params.id || item.id === req.params.id)
      );
    }

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: 'Inquiry not found or not owned by this account.',
      });
    }
    return res.status(200).json({ success: true, data: inquiry });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getCustomerInquiries,
  getCustomerInquiryById,
};
