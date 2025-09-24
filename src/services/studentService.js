import { studentApi } from '../utils/supabase/redux/api.js';

export const studentService = {
  // Get all students (for admin and teachers)
  getAllStudents: async () => {
    try {
      const response = await studentApi.getStudent();
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get student by ID
  getStudentById: async (id) => {
    try {
      const response = await studentApi.getStudentById(id);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Create new student (by teacher)
  createStudent: async (studentData) => {
    try {
      const response = await studentApi.postStudent(studentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Update student
  updateStudent: async (id, studentData) => {
    try {
      const response = await studentApi.postStudentByIdAndGroupId(studentData, id, studentData.groupId);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Delete student
  deleteStudent: async (id) => {
    try {
      const response = await studentApi.deleteStudent(id);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get student balance
  getStudentBalance: async (id) => {
    try {
      const response = await studentApi.getStudentById(id); // assuming balance comes in student details
      return response.data.balance;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get student transactions
  getStudentTransactions: async (id) => {
    try {
      const response = await studentApi.getTransaction(id);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get students by teacher
  getStudentsByTeacher: async (teacherId) => {
    try {
      const response = await studentApi.getStudentByCode(teacherId); // adjust if different endpoint
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};