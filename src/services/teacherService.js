import api from './api.js';

export const teacherService = {
  // Get all teachers (for admin)
  getAllTeachers: async () => {
    try {
      const response = await api.get('/api/teachers');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get teacher by ID
  getTeacherById: async (id) => {
    try {
      const response = await api.get(`/api/teachers/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new teacher (by admin)
  createTeacher: async (teacherData) => {
    try {
      const response = await api.post('/api/teachers', teacherData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update teacher
  updateTeacher: async (id, teacherData) => {
    try {
      const response = await api.put(`/api/teachers/${id}`, teacherData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete teacher
  deleteTeacher: async (id) => {
    try {
      const response = await api.delete(`/api/teachers/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Give coins to student
  giveCoinsToStudent: async (teacherId, studentId, amount, reason) => {
    try {
      const response = await api.post(`/api/teachers/${teacherId}/give-coins`, {
        studentId,
        amount,
        reason,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get teacher's students
  getTeacherStudents: async (teacherId) => {
    try {
      const response = await api.get(`/api/teachers/${teacherId}/students`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get teacher's coin distribution history
  getCoinHistory: async (teacherId) => {
    try {
      const response = await api.get(`/api/teachers/${teacherId}/coin-history`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};