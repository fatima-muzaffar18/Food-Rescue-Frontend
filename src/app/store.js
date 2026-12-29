
import { configureStore } from "@reduxjs/toolkit";

// Import authentication reducer
import authReducer from "../features/auth/authSlice";

// Configure Redux store
export const store = configureStore({
    reducer: {
        auth: authReducer
    }
});
