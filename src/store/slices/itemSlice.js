import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { itemService } from '../../services/itemService.js';

// Async thunks
export const fetchAllItems = createAsyncThunk(
  'items/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await itemService.getAllItems();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchItemById = createAsyncThunk(
  'items/fetchById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await itemService.getItemById(id);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createItem = createAsyncThunk(
  'items/create',
  async (itemData, { rejectWithValue }) => {
    try {
      const response = await itemService.createItem(itemData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateItem = createAsyncThunk(
  'items/update',
  async ({ id, itemData }, { rejectWithValue }) => {
    try {
      const response = await itemService.updateItem(id, itemData);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const deleteItem = createAsyncThunk(
  'items/delete',
  async (id, { rejectWithValue }) => {
    try {
      await itemService.deleteItem(id);
      return id;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const purchaseItem = createAsyncThunk(
  'items/purchase',
  async ({ itemId, studentId }, { rejectWithValue }) => {
    try {
      const response = await itemService.purchaseItem(itemId, studentId);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchAvailableItems = createAsyncThunk(
  'items/fetchAvailable',
  async (studentId, { rejectWithValue }) => {
    try {
      const response = await itemService.getAvailableItems(studentId);
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'items/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await itemService.getCategories();
      return response;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

// Initial state
const initialState = {
  items: [],
  availableItems: [],
  categories: [],
  currentItem: null,
  loading: false,
  error: null,
  purchaseLoading: false,
  purchaseError: null,
};

// Items slice
const itemSlice = createSlice({
  name: 'items',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
      state.purchaseError = null;
    },
    clearCurrentItem: (state) => {
      state.currentItem = null;
    },
    setCurrentItem: (state, action) => {
      state.currentItem = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch all items
      .addCase(fetchAllItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllItems.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items || action.payload;
      })
      .addCase(fetchAllItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch item by ID
      .addCase(fetchItemById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItemById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentItem = action.payload.item || action.payload;
      })
      .addCase(fetchItemById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Create item
      .addCase(createItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload.item || action.payload);
      })
      .addCase(createItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Update item
      .addCase(updateItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateItem.fulfilled, (state, action) => {
        state.loading = false;
        const updatedItem = action.payload.item || action.payload;
        const index = state.items.findIndex(i => i.id === updatedItem.id);
        if (index !== -1) {
          state.items[index] = updatedItem;
        }
        if (state.currentItem?.id === updatedItem.id) {
          state.currentItem = updatedItem;
        }
      })
      .addCase(updateItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Delete item
      .addCase(deleteItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteItem.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter(i => i.id !== action.payload);
        if (state.currentItem?.id === action.payload) {
          state.currentItem = null;
        }
      })
      .addCase(deleteItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Purchase item
      .addCase(purchaseItem.pending, (state) => {
        state.purchaseLoading = true;
        state.purchaseError = null;
      })
      .addCase(purchaseItem.fulfilled, (state, action) => {
        state.purchaseLoading = false;
        // You might want to update available items or student balance here
      })
      .addCase(purchaseItem.rejected, (state, action) => {
        state.purchaseLoading = false;
        state.purchaseError = action.payload;
      })
      
      // Fetch available items
      .addCase(fetchAvailableItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAvailableItems.fulfilled, (state, action) => {
        state.loading = false;
        state.availableItems = action.payload.items || action.payload;
      })
      .addCase(fetchAvailableItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      // Fetch categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload.categories || action.payload;
      });
  },
});

export const { clearError, clearCurrentItem, setCurrentItem } = itemSlice.actions;
export default itemSlice.reducer;