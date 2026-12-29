
import { configureStore } from "@reduxjs/toolkit";

import foodRequestsReducer from "../features/foodRequests/foodRequestsSlice";
import authReducer from "../features/auth/authSlice";

export const store = configureStore({
    reducer: {
        foodRequests: foodRequestsReducer,
        auth: authReducer
    }
});
