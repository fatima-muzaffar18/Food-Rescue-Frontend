
import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authslice";
import dashboardReducer from "../features/dashboard/dashboardSlice";
import donationReducer from "../features/donations/donationSlice";
import foodRequestsReducer from "../features/foodRequests/foodRequestsSlice";

// Configure Redux store with all project reducers
export const store = configureStore({
    reducer: {
        auth: authReducer,
        dashboard: dashboardReducer,
        donations: donationReducer,
        foodRequests: foodRequestsReducer,
    },
});
