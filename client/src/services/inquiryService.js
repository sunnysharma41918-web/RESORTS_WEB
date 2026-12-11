import api from './api';

export const inquiryService = {
  async getInquiries() {
    const response = await api.get('/inquiries');
    return response.data || response;
  },

  async createInquiry(data) {
    const response = await api.post('/inquiries', data);
    return response.data || response;
  },

  async updateInquiryStatus(id, status) {
    const response = await api.patch(`/inquiries/${id}/status`, { status });
    return response.data || response;
  },

  async deleteInquiry(id) {
    const response = await api.delete(`/inquiries/${id}`);
    return response.data || response;
  },
};
