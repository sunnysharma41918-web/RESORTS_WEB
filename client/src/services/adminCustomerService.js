import api from './api';

export const adminCustomerService = {
  getCustomers(search = '') {
    return api.get('/admin/customers', { params: { search } });
  },
  getCustomer(id) {
    return api.get(`/admin/customers/${id}`);
  },
  getInquiries(id) {
    return api.get(`/admin/customers/${id}/inquiries`);
  },
  getBookings(id) {
    return api.get(`/admin/customers/${id}/bookings`);
  },
  getSupport(id) {
    return api.get(`/admin/customers/${id}/support`);
  },
  getActivity(id) {
    return api.get(`/admin/customers/${id}/activity`);
  },
  updateInquiry(id, data) {
    return api.patch(`/inquiries/${id}/status`, data);
  },
  createBooking(data) {
    return api.post('/admin/bookings', data);
  },
  updateBooking(id, data) {
    return api.patch(`/admin/bookings/${id}`, data);
  },
  updateSupport(id, data) {
    return api.patch(`/admin/support/${id}`, data);
  },
};
