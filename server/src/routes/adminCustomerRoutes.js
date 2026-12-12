const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  getAdminCustomers,
  getAdminCustomerById,
  getAdminCustomerInquiries,
  getAdminCustomerBookings,
  getAdminCustomerSupport,
  getAdminCustomerActivity,
} = require('../controllers/adminCustomerController');
const {
  getAdminBookings,
  createAdminBooking,
  updateAdminBooking,
} = require('../controllers/customerBookingController');
const {
  getAdminSupportTickets,
  updateAdminSupportTicket,
} = require('../controllers/customerSupportController');

const router = express.Router();

router.use(protect);
router.use(authorize('superadmin', 'manager', 'concierge'));

router.get('/customers', getAdminCustomers);
router.get('/customers/:id', getAdminCustomerById);
router.get('/customers/:id/inquiries', getAdminCustomerInquiries);
router.get('/customers/:id/bookings', getAdminCustomerBookings);
router.get('/customers/:id/support', getAdminCustomerSupport);
router.get('/customers/:id/activity', getAdminCustomerActivity);

router.get('/bookings', getAdminBookings);
router.post('/bookings', createAdminBooking);
router.patch('/bookings/:id', updateAdminBooking);

router.get('/support', getAdminSupportTickets);
router.patch('/support/:id', updateAdminSupportTicket);

module.exports = router;
