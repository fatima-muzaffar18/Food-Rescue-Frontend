import { configureStore } from "@reduxjs/toolkit";

// Authentication reducer
import authReducer from "../features/auth/authSlice";

// Food Requests reducer
import foodRequestsReducer from "../features/foodRequests/foodRequestsSlice";

// Configure Redux store
export const store = configureStore({
    reducer: {
        auth: authReducer,
        foodRequests: foodRequestsReducer
    }
});