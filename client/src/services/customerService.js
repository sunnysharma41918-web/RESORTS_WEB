import api from './api';

export const customerService = {
  register(data) {
    return api.post('/customer/auth/register', data);
  },
  login(data) {
    return api.post('/customer/auth/login', data);
  },
  googleLogin(credential) {
    return api.post('/customer/auth/google', { credential });
  },
  forgotPassword(email) {
    return api.post('/customer/auth/forgot-password', { email });
  },
  sendOtp(email) {
    return api.post('/customer/auth/forgot-password', { email });
  },
  verifyOtp(email, otp) {
    return api.post('/customer/auth/verify-otp', { email, otp });
  },
  resendOtp(email) {
    return api.post('/customer/auth/resend-otp', { email });
  },
  resetPasswordWithOtp(resetChallenge, password, confirmPassword) {
    return api.post('/customer/auth/reset-password', {
      resetChallenge,
      password,
      confirmPassword,
    });
  },
  resetPassword(token, password, confirmPassword) {
    return api.post('/customer/auth/reset-password', {
      token,
      password,
      confirmPassword,
    });
  },
  getMe() {
    return api.get('/customer/auth/me');
  },
  logout() {
    return api.post('/customer/auth/logout');
  },
  getProfile() {
    return api.get('/customer/profile');
  },
  updateProfile(data) {
    return api.put('/customer/profile', data);
  },
  changePassword(data) {
    return api.put('/customer/profile/password', data);
  },
  getInquiries() {
    return api.get('/customer/inquiries');
  },
  getInquiry(id) {
    return api.get(`/customer/inquiries/${id}`);
  },
  getBookings() {
    return api.get('/customer/bookings');
  },
  getBooking(id) {
    return api.get(`/customer/bookings/${id}`);
  },
  getNotifications() {
    return api.get('/customer/notifications');
  },
  markNotificationRead(id) {
    return api.patch(`/customer/notifications/${id}/read`);
  },
  getSupportTickets() {
    return api.get('/customer/support');
  },
  createSupportTicket(data) {
    return api.post('/customer/support', data);
  },
};
