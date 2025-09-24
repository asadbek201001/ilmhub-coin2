import api from './api.js';

export const itemService = {
  // Get all items
  getAllItems: async () => {
    try {
      const response = await api.get('/api/items');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get item by ID
  getItemById: async (id) => {
    try {
      const response = await api.get(`/api/items/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new item (by admin)
  createItem: async (itemData) => {
    try {
      const response = await api.post('/api/items', itemData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update item
  updateItem: async (id, itemData) => {
    try {
      const response = await api.put(`/api/items/${id}`, itemData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete item
  deleteItem: async (id) => {
    try {
      const response = await api.delete(`/api/items/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Purchase item (by student)
  purchaseItem: async (itemId, studentId) => {
    try {
      const response = await api.post('/api/items/purchase', {
        itemId,
        studentId,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get available items for student
  getAvailableItems: async (studentId) => {
    try {
      const response = await api.get(`/api/items/available/${studentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get item categories
  getCategories: async () => {
    try {
      const response = await api.get('/api/items/categories');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};