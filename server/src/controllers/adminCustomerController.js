const Customer = require('../models/Customer');
const Inquiry = require('../models/Inquiry');
const Booking = require('../models/Booking');
const SupportTicket = require('../models/SupportTicket');
const CustomerActivity = require('../models/CustomerActivity');
const { readDB, isMongoReady } = require('../data/localStore');

function safeCustomer(customer) {
  const plain =
    typeof customer.toObject === 'function'
      ? customer.toObject()
      : JSON.parse(JSON.stringify(customer));
  delete plain.password;
  delete plain.passwordResetToken;
  delete plain.passwordResetExpires;
  delete plain.sessionVersion;
  delete plain.__v;
  const fields = [
    plain.name,
    plain.email,
    plain.mobile,
    plain.country,
    plain.address,
    plain.profilePicture,
  ];
  plain.profileCompletion = Math.round(
    (fields.filter((value) => Boolean(String(value || '').trim())).length / fields.length) * 100
  );
  plain.id = plain.id || plain._id;
  return plain;
}

async function getAdminCustomers(req, res, next) {
  try {
    const search = String(req.query.search || '').trim();
    let customers;
    if (isMongoReady()) {
      const filter = search
        ? {
            $or: [
              { name: { $regex: search, $options: 'i' } },
              { email: { $regex: search, $options: 'i' } },
              { mobile: { $regex: search, $options: 'i' } },
            ],
          }
        : {};
      customers = await Customer.find(filter).select('-password').sort({ createdAt: -1 });
    } else {
      const db = readDB();
      const lower = search.toLowerCase();
      customers = db.customers
        .filter(
          (customer) =>
            !search ||
            String(customer.name || '').toLowerCase().includes(lower) ||
            String(customer.email || '').toLowerCase().includes(lower) ||
            String(customer.mobile || '').toLowerCase().includes(lower)
        )
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({
      success: true,
      count: customers.length,
      data: customers.map(safeCustomer),
    });
  } catch (error) {
    next(error);
  }
}

async function getAdminCustomerById(req, res, next) {
  try {
    let customer;
    if (isMongoReady()) {
      customer = await Customer.findById(req.params.id).select('-password');
    } else {
      const db = readDB();
      customer = db.customers.find(
        (item) => item._id === req.params.id || item.id === req.params.id
      );
    }
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer not found.' });
    }
    return res.status(200).json({ success: true, data: safeCustomer(customer) });
  } catch (error) {
    next(error);
  }
}

async function getAdminCustomerInquiries(req, res, next) {
  try {
    let inquiries;
    if (isMongoReady()) {
      inquiries = await Inquiry.find({ customer: req.params.id }).sort({ createdAt: -1 });
    } else {
      const db = readDB();
      inquiries = db.inquiries
        .filter((item) => item.customer === req.params.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({ success: true, count: inquiries.length, data: inquiries });
  } catch (error) {
    next(error);
  }
}

async function getAdminCustomerBookings(req, res, next) {
  try {
    let bookings;
    if (isMongoReady()) {
      bookings = await Booking.find({ customer: req.params.id }).sort({ createdAt: -1 });
    } else {
      const db = readDB();
      bookings = db.bookings
        .filter((item) => item.customer === req.params.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    next(error);
  }
}

async function getAdminCustomerSupport(req, res, next) {
  try {
    let tickets;
    if (isMongoReady()) {
      tickets = await SupportTicket.find({ customer: req.params.id }).sort({ createdAt: -1 });
    } else {
      const db = readDB();
      tickets = db.supportTickets
        .filter((item) => item.customer === req.params.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({ success: true, count: tickets.length, data: tickets });
  } catch (error) {
    next(error);
  }
}

async function getAdminCustomerActivity(req, res, next) {
  try {
    let activities;
    if (isMongoReady()) {
      activities = await CustomerActivity.find({ customer: req.params.id })
        .sort({ createdAt: -1 })
        .limit(100);
    } else {
      const db = readDB();
      activities = db.customerActivities
        .filter((item) => item.customer === req.params.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 100);
    }
    return res.status(200).json({ success: true, count: activities.length, data: activities });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAdminCustomers,
  getAdminCustomerById,
  getAdminCustomerInquiries,
  getAdminCustomerBookings,
  getAdminCustomerSupport,
  getAdminCustomerActivity,
};
