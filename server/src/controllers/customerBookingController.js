const Booking = require('../models/Booking');
const Customer = require('../models/Customer');
const { readDB, writeDB, isMongoReady } = require('../data/localStore');
const { createCustomerNotification } = require('../services/notificationService');

function customerId(customer) {
  return customer._id || customer.id;
}

async function getCustomerBookings(req, res, next) {
  try {
    const id = customerId(req.customer);
    let bookings;
    if (isMongoReady()) {
      bookings = await Booking.find({ customer: id }).sort({ createdAt: -1 });
    } else {
      const db = readDB();
      bookings = db.bookings
        .filter((item) => item.customer === id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    next(error);
  }
}

async function getCustomerBookingById(req, res, next) {
  try {
    const id = customerId(req.customer);
    let booking;
    if (isMongoReady()) {
      booking = await Booking.findOne({ _id: req.params.id, customer: id });
    } else {
      const db = readDB();
      booking = db.bookings.find(
        (item) =>
          item.customer === id &&
          (item._id === req.params.id || item.id === req.params.id)
      );
    }
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found or not owned by this account.',
      });
    }
    return res.status(200).json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
}

async function getAdminBookings(req, res, next) {
  try {
    let bookings;
    if (isMongoReady()) {
      bookings = await Booking.find()
        .populate('customer', 'name email mobile')
        .sort({ createdAt: -1 });
    } else {
      const db = readDB();
      bookings = db.bookings
        .map((booking) => ({
          ...booking,
          customer: db.customers.find(
            (customer) => customer._id === booking.customer || customer.id === booking.customer
          ),
        }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (error) {
    next(error);
  }
}

async function createAdminBooking(req, res, next) {
  try {
    const {
      customer,
      inquiry,
      resortName,
      destination = '',
      checkIn,
      checkOut,
      guests = '',
      status = 'pending',
      paymentStatus = 'not-applicable',
      details = '',
    } = req.body;

    if (!customer || !resortName) {
      return res.status(400).json({
        success: false,
        message: 'Customer and resort name are required.',
      });
    }
    const allowedStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
    const allowedPaymentStatuses = ['not-applicable', 'unpaid', 'pending', 'paid', 'refunded'];
    if (!allowedStatuses.includes(status) || !allowedPaymentStatuses.includes(paymentStatus)) {
      return res.status(400).json({ success: false, message: 'Invalid booking status.' });
    }

    let booking;
    if (isMongoReady()) {
      const existingCustomer = await Customer.findById(customer);
      if (!existingCustomer) {
        return res.status(404).json({ success: false, message: 'Customer not found.' });
      }
      booking = await Booking.create({
        customer,
        inquiry: inquiry || undefined,
        resortName: String(resortName).trim(),
        destination: String(destination).trim(),
        checkIn: checkIn ? new Date(checkIn) : undefined,
        checkOut: checkOut ? new Date(checkOut) : undefined,
        guests: String(guests).trim(),
        status,
        paymentStatus,
        details: String(details).trim(),
      });
    } else {
      const db = readDB();
      const existingCustomer = db.customers.find(
        (item) => item._id === customer || item.id === customer
      );
      if (!existingCustomer) {
        return res.status(404).json({ success: false, message: 'Customer not found.' });
      }
      const id = `booking-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      booking = {
        _id: id,
        id,
        customer,
        inquiry: inquiry || '',
        resortName: String(resortName).trim(),
        destination: String(destination).trim(),
        checkIn: checkIn || '',
        checkOut: checkOut || '',
        guests: String(guests).trim(),
        status,
        paymentStatus,
        details: String(details).trim(),
        adminNotes: '',
        createdAt: new Date().toISOString(),
      };
      db.bookings.unshift(booking);
      writeDB(db);
    }

    await createCustomerNotification({
      customer,
      type: 'booking',
      title: status === 'confirmed' ? 'Booking confirmed' : 'Booking created',
      message:
        status === 'confirmed'
          ? `Your booking at ${resortName} has been confirmed.`
          : `A booking record for ${resortName} has been created.`,
      link: '/account/dashboard/bookings',
      metadata: { bookingId: booking._id || booking.id, status },
    });
    return res.status(201).json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
}

async function updateAdminBooking(req, res, next) {
  try {
    const { status, paymentStatus, details, adminNotes } = req.body;
    const allowedStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];
    const allowedPaymentStatuses = ['not-applicable', 'unpaid', 'pending', 'paid', 'refunded'];
    if (
      (status && !allowedStatuses.includes(status)) ||
      (paymentStatus && !allowedPaymentStatuses.includes(paymentStatus))
    ) {
      return res.status(400).json({ success: false, message: 'Invalid booking status.' });
    }

    let booking;
    if (isMongoReady()) {
      booking = await Booking.findById(req.params.id);
      if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found.' });
      }
      if (status) booking.status = status;
      if (paymentStatus) booking.paymentStatus = paymentStatus;
      if (details !== undefined) booking.details = details;
      if (adminNotes !== undefined) booking.adminNotes = adminNotes;
      await booking.save();
    } else {
      const db = readDB();
      booking = db.bookings.find(
        (item) => item._id === req.params.id || item.id === req.params.id
      );
      if (!booking) {
        return res.status(404).json({ success: false, message: 'Booking not found.' });
      }
      if (status) booking.status = status;
      if (paymentStatus) booking.paymentStatus = paymentStatus;
      if (details !== undefined) booking.details = details;
      if (adminNotes !== undefined) booking.adminNotes = adminNotes;
      writeDB(db);
    }

    await createCustomerNotification({
      customer: booking.customer,
      type: 'booking',
      title: 'Booking updated',
      message: `Your booking status is now ${booking.status}.`,
      link: '/account/dashboard/bookings',
      metadata: {
        bookingId: booking._id || booking.id,
        status: booking.status,
        paymentStatus: booking.paymentStatus,
      },
    });
    return res.status(200).json({ success: true, data: booking });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getCustomerBookings,
  getCustomerBookingById,
  getAdminBookings,
  createAdminBooking,
  updateAdminBooking,
};
