
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import foodRequestsReducer from "../features/foodRequests/foodRequestsSlice";

// Configure Redux store with both reducers
export const store = configureStore({
  reducer: {
    auth: authReducer,
    foodRequests: foodRequestsReducer,
  },
});
