import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { teacherService } from '../../services/teacherService.js';

// Async thunks
export const fetchAllTeachers = createAsyncThunk(
  'teachers/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await teacherService.getAllTeachers();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchTeacherById = createAsyncThunk(
  'teachers/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await teacherService.getTeacherById(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createTeacher = createAsyncThunk(
  'teachers/create',
  async (teacherData, { rejectWithValue }) => {
    try {
      const response = await teacherService.createTeacher(teacherData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateTeacher = createAsyncThunk(
  'teachers/update',
  async ({ id, teacherData }, { rejectWithValue }) => {
    try {
      const response = await teacherService.updateTeacher(id, teacherData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const deleteTeacher = createAsyncThunk(
  'teachers/delete',
  async (id, { rejectWithValue }) => {
    try {
      await teacherService.deleteTeacher(id);
      return id;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const giveCoinsToStudent = createAsyncThunk(
  'teachers/giveCoins',
  async ({ teacherId, studentId, amount, reason }, { rejectWithValue }) => {
    try {
      const response = await teacherService.giveCoinsToStudent(teacherId, studentId, amount, reason);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchTeacherStudents = createAsyncThunk(
  'teachers/fetchStudents',
  async (teacherId, { rejectWithValue }) => {
    try {
      const response = await teacherService.getTeacherStudents(teacherId);
      return { teacherId, students: response.students || response };
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchCoinHistory = createAsyncThunk(
  'teachers/fetchCoinHistory',
  async (teacherId, { rejectWithValue }) => {
    try {
      const response = await teacherService.getCoinHistory(teacherId);
      return { teacherId, history: response.history || response };
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Initial state
const initialState = {
  teachers: [],
  currentTeacher: null,
  teacherStudents: {},
  coinHistory: {},
  loading: false,
  error: null,
  giveCoinsLoading: false,
  giveCoinsError: null,
};

// Teachers slice
const teacherSlice = createSlice({
  name: 'teachers',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
      state.giveCoinsError = null;
    },
    clearCurrentTeacher: (state) => {
      state.currentTeacher = null;
    },
    setCurrentTeacher: (state, action) => {
      state.currentTeacher = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all teachers
      .addCase(fetchAllTeachers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllTeachers.fulfilled, (state, action) => {
        state.loading = false;
        state.teachers = action.payload.teachers || action.payload;
      })
      .addCase(fetchAllTeachers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch teacher by ID
      .addCase(fetchTeacherById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeacherById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentTeacher = action.payload.teacher || action.payload;
      })
      .addCase(fetchTeacherById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Create teacher
      .addCase(createTeacher.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTeacher.fulfilled, (state, action) => {
        state.loading = false;
        state.teachers.push(action.payload.teacher || action.payload);
      })
      .addCase(createTeacher.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update teacher
      .addCase(updateTeacher.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTeacher.fulfilled, (state, action) => {
        state.loading = false;
        const updatedTeacher = action.payload.teacher || action.payload;
        const index = state.teachers.findIndex(t => t.id === updatedTeacher.id);
        if (index !== -1) {
          state.teachers[index] = updatedTeacher;
        }
        if (state.currentTeacher?.id === updatedTeacher.id) {
          state.currentTeacher = updatedTeacher;
        }
      })
      .addCase(updateTeacher.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Delete teacher
      .addCase(deleteTeacher.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTeacher.fulfilled, (state, action) => {
        state.loading = false;
        state.teachers = state.teachers.filter(t => t.id !== action.payload);
        if (state.currentTeacher?.id === action.payload) {
          state.currentTeacher = null;
        }
      })
      .addCase(deleteTeacher.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Give coins to student
      .addCase(giveCoinsToStudent.pending, (state) => {
        state.giveCoinsLoading = true;
        state.giveCoinsError = null;
      })
      .addCase(giveCoinsToStudent.fulfilled, (state, action) => {
        state.giveCoinsLoading = false;
        // You might want to update local state based on the response
      })
      .addCase(giveCoinsToStudent.rejected, (state, action) => {
        state.giveCoinsLoading = false;
        state.giveCoinsError = action.payload;
      })
      
      // Fetch teacher students
      .addCase(fetchTeacherStudents.fulfilled, (state, action) => {
        state.teacherStudents[action.payload.teacherId] = action.payload.students;
      })
      
      // Fetch coin history
      .addCase(fetchCoinHistory.fulfilled, (state, action) => {
        state.coinHistory[action.payload.teacherId] = action.payload.history;
      });
  },
});

export const { clearError, clearCurrentTeacher, setCurrentTeacher } = teacherSlice.actions;
export default teacherSlice.reducer;