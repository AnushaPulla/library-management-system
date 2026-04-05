import apiClient from './api';

const borrowService = {
  borrowBook: async (bookId, returnDate) => {
    try {
      const response = await apiClient.post('/borrows', {
        bookId,
        returnDate,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  returnBook: async (borrowId) => {
    try {
      const response = await apiClient.put(`/borrows/${borrowId}/return`, {});
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getUserBorrows: async (userId) => {
    try {
      const response = await apiClient.get(`/borrows/user/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getAllBorrows: async (page = 1, limit = 10) => {
    try {
      const response = await apiClient.get('/borrows', {
        params: { page, limit },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getBorrowById: async (borrowId) => {
    try {
      const response = await apiClient.get(`/borrows/${borrowId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default borrowService;
