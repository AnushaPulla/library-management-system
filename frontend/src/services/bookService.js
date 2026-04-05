import apiClient from './api';

const bookService = {
  getAllBooks: async (page = 1, limit = 10, search = '', category = '') => {
    try {
      const response = await apiClient.get('/books', {
        params: { page, limit, search, category },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getBookById: async (bookId) => {
    try {
      const response = await apiClient.get(`/books/${bookId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  createBook: async (bookData) => {
    try {
      const response = await apiClient.post('/books', bookData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateBook: async (bookId, bookData) => {
    try {
      const response = await apiClient.put(`/books/${bookId}`, bookData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  deleteBook: async (bookId) => {
    try {
      const response = await apiClient.delete(`/books/${bookId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  searchBooks: async (query) => {
    try {
      const response = await apiClient.get('/books/search', {
        params: { q: query },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default bookService;
