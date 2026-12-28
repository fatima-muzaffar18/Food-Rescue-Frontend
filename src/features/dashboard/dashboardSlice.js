
import { createSlice } from "@reduxjs/toolkit";

// Set initial dashboard state
const initialState = {
    totalDonations: 0,
    availableDonations: 0,
    reservedDonations: 0,
    completedDonations: 0
};

// Create dashboard slice
const dashboardSlice = createSlice({
    name: "dashboard",
    initialState,
    reducers: {

        // Update dashboard statistics
        setDashboardStats: (state, action) => {
            state.totalDonations = action.payload.totalDonations;
            state.availableDonations = action.payload.availableDonations;
            state.reservedDonations = action.payload.reservedDonations;
            state.completedDonations = action.payload.completedDonations;
        }
    }
});

// Export dashboard actions
export const { setDashboardStats } = dashboardSlice.actions;

// Export dashboard reducer
export default dashboardSlice.reducer;
