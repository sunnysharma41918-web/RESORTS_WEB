const express = require('express');
const { protectCustomer } = require('../middleware/customerAuthMiddleware');
const {
  getCustomerProfile,
  updateCustomerProfile,
  changeCustomerPassword,
} = require('../controllers/customerProfileController');
const {
  getCustomerInquiries,
  getCustomerInquiryById,
} = require('../controllers/customerInquiryController');
const { createInquiry } = require('../controllers/inquiryController');
const {
  getCustomerBookings,
  getCustomerBookingById,
} = require('../controllers/customerBookingController');
const {
  getCustomerNotifications,
  markCustomerNotificationRead,
} = require('../controllers/customerNotificationController');
const {
  getCustomerSupportTickets,
  createCustomerSupportTicket,
} = require('../controllers/customerSupportController');

const router = express.Router();

router.use(protectCustomer);

router.get('/profile', getCustomerProfile);
router.put('/profile', updateCustomerProfile);
router.put('/profile/password', changeCustomerPassword);

router.get('/inquiries', getCustomerInquiries);
router.get('/inquiries/:id', getCustomerInquiryById);
router.post('/inquiries', createInquiry);

router.get('/bookings', getCustomerBookings);
router.get('/bookings/:id', getCustomerBookingById);

router.get('/notifications', getCustomerNotifications);
router.patch('/notifications/:id/read', markCustomerNotificationRead);

router.get('/support', getCustomerSupportTickets);
router.post('/support', createCustomerSupportTicket);

module.exports = router;
