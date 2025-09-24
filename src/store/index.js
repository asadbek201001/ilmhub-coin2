// Libraries
import { configureStore } from "@reduxjs/toolkit";

// Slices
import authSlice from "./slices/authSlice";
import groupSlice from "./slices/groupSlice";
import rewardItemSlice from "./slices/rewardItemSlice";
import studentSlice from "./slices/studentSlice";
import transactionSlice from "./slices/transactionSlice";
import userSlice from "./slices/userSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    group: groupSlice,
    rewardItem: rewardItemSlice,
    students: studentSlice,
    transaction: transactionSlice,
    users: userSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
  devTools: true,
});