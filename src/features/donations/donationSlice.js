
import { createSlice } from "@reduxjs/toolkit";

// Set initial donation state
const initialState = {
    donations: [],
    loading: false,
    error: null
};

// Create donation slice
const donationSlice = createSlice({
    name: "donations",
    initialState,
    reducers: {

        // Save all food donations
        setDonations: (state, action) => {
            state.donations = action.payload;
        },

        // Add a new food donation
        addDonation: (state, action) => {
            state.donations.push(action.payload);
        },

        // Update an existing food donation
        updateDonation: (state, action) => {
            const index = state.donations.findIndex(
                (item) => item._id === action.payload._id
            );

            if (index !== -1) {
                state.donations[index] = action.payload;
            }
        },

        // Delete a food donation
        deleteDonation: (state, action) => {
            state.donations = state.donations.filter(
                (item) => item._id !== action.payload
            );
        }
    }
});

// Export donation actions
export const {
    setDonations,
    addDonation,
    updateDonation,
    deleteDonation
} = donationSlice.actions;

// Export donation reducer
export default donationSlice.reducer;
