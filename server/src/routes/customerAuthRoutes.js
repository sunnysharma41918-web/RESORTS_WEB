const express = require('express');
const rateLimit = require('express-rate-limit');
const { protectCustomer } = require('../middleware/customerAuthMiddleware');
const {
  registerCustomer,
  loginCustomer,
  googleCustomer,
  getCustomerMe,
  logoutCustomer,
  forgotCustomerPassword,
  resetCustomerPassword,
} = require('../controllers/customerAuthController');
const {
  sendOtp,
  verifyOtp,
  resendOtp,
  resetPasswordWithOtp,
} = require('../controllers/customerOtpController');

const router = express.Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again later.',
  },
});

const resetLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many reset requests. Please try again later.',
  },
});

const otpVerifyLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many OTP attempts. Please try again later.',
  },
});

const otpResendLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 3,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many resend requests. Please try again later.',
  },
});

router.post('/register', authLimiter, registerCustomer);
router.post('/login', authLimiter, loginCustomer);
router.post('/google', authLimiter, googleCustomer);
router.post('/forgot-password', resetLimiter, sendOtp);
router.post('/verify-otp', otpVerifyLimiter, verifyOtp);
router.post('/resend-otp', otpResendLimiter, resendOtp);
router.post('/reset-password', resetLimiter, resetPasswordWithOtp);
router.post('/reset-password/:token', resetLimiter, resetCustomerPassword);
router.get('/me', protectCustomer, getCustomerMe);
router.post('/logout', logoutCustomer);

module.exports = router;
