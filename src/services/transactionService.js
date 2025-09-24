import api from './api.js';

export const transactionService = {
  // Get all transactions (for admin)
  getAllTransactions: async () => {
    try {
      const response = await api.get('/api/transactions');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get transactions by student ID
  getTransactionsByStudent: async (studentId) => {
    try {
      const response = await api.get(`/api/transactions/student/${studentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get transactions by teacher ID
  getTransactionsByTeacher: async (teacherId) => {
    try {
      const response = await api.get(`/api/transactions/teacher/${teacherId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get transaction by ID
  getTransactionById: async (id) => {
    try {
      const response = await api.get(`/api/transactions/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create transaction (coin distribution)
  createTransaction: async (transactionData) => {
    try {
      const response = await api.post('/api/transactions', transactionData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get transaction statistics
  getTransactionStats: async () => {
    try {
      const response = await api.get('/api/transactions/stats');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get purchase history
  getPurchaseHistory: async (studentId) => {
    try {
      const response = await api.get(`/api/transactions/purchases/${studentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get coin distribution history
  getCoinDistributionHistory: async (teacherId) => {
    try {
      const response = await api.get(`/api/transactions/distributions/${teacherId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};